import { Form, Login, Unit, User } from "@/data/services";
import { getCachedResponsibleFreeSlots, rememberResponsibleFreeSlots } from "@/data/services/Home";
import { FormService } from "@/data/models";
import { UserRole } from "@/data/constants/user-roles";
import { useMain, useStorage, useToast } from "@/data/hooks";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  answersFromQuestions,
  buildAnswerPayload,
  findChildNameQuestion,
  getAnswer,
  getQuestionError,
  groupQuestionsByTopic,
  normalizeText,
  TFormAnswers,
} from "../helpers/questions";
import { buildUserPrefix, buildUserSuffixFromName, sanitizeUserSuffix } from "../helpers/username";

export const APP_ACCESS_STEP_KEY = "app-access";

export interface IUnitOption {
  id: number;
  descricao: string;
}

export interface ITopicStep {
  key: string;
  kind: "topic";
  label: string;
  questions: FormService.IInitialFormQuestion[];
}

export interface IAccessStep {
  key: typeof APP_ACCESS_STEP_KEY;
  kind: "access";
  label: string;
}

export type IRegistrationStep = ITopicStep | IAccessStep;

export function useFormChild(patientUserId = 0, patientUsername = "") {
  const { t } = useTranslation("childRegistration");
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setLoad } = useMain();
  const { getData } = useStorage();
  const isEditMode = patientUserId > 0;
  const { getPerguntas, saveRespostas } = Form();
  const { checkUsername } = User();
  const { getAllUnitByNetworkIdPaged, getUnitById } = Unit();
  const { getUserUnitAndIdByIdUser } = Login();

  const [questions, setQuestions] = useState<FormService.IInitialFormQuestion[]>([]);
  const [answers, setAnswers] = useState<TFormAnswers>({});
  const [units, setUnits] = useState<IUnitOption[]>([]);
  const [selectedUnitId, setSelectedUnitId] = useState<string>("");
  const [user, setUser] = useState<string>("");
  const [validatedUser, setValidatedUser] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [verified, setVerified] = useState<boolean>(false);
  const [isFormLoading, setIsFormLoading] = useState<boolean>(true);
  const [loadFailed, setLoadFailed] = useState<boolean>(false);
  const [disabledBtn, setDisabledBtn] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [highestReachedStep, setHighestReachedStep] = useState<number>(0);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const previousUserPrefixRef = useRef<string>("");
  const lastAutoUserSuffixRef = useRef<string>("");
  const userRef = useRef<string>("");
  const getDataRef = useRef(getData);
  const getPerguntasRef = useRef(getPerguntas);
  const getAllUnitByNetworkIdPagedRef = useRef(getAllUnitByNetworkIdPaged);
  const getUnitByIdRef = useRef(getUnitById);
  const getUserUnitAndIdByIdUserRef = useRef(getUserUnitAndIdByIdUser);
  const patientUserIdRef = useRef(patientUserId);

  getDataRef.current = getData;
  patientUserIdRef.current = patientUserId;
  getPerguntasRef.current = getPerguntas;
  getAllUnitByNetworkIdPagedRef.current = getAllUnitByNetworkIdPaged;
  getUnitByIdRef.current = getUnitById;
  getUserUnitAndIdByIdUserRef.current = getUserUnitAndIdByIdUser;

  const topicGroups = useMemo(() => groupQuestionsByTopic(questions), [questions]);
  const formSteps = useMemo<IRegistrationStep[]>(() => {
    const topicSteps: ITopicStep[] = topicGroups.map((group, index) => ({
      key: `topic-${index}-${group.topic}`,
      kind: "topic",
      label: group.topic,
      questions: group.questions,
    }));
    const accessStep: IAccessStep = { key: APP_ACCESS_STEP_KEY, kind: "access", label: t("step_access") };
    const authorizationIndex = topicSteps.findIndex((step) => normalizeText(step.label).trim() === "autorizacao");

    const steps = authorizationIndex < 0
      ? [...topicSteps, accessStep]
      : [
          ...topicSteps.slice(0, authorizationIndex),
          accessStep,
          ...topicSteps.slice(authorizationIndex),
        ];

    return isEditMode ? steps.filter((step) => step.kind !== "access") : steps;
  }, [isEditMode, t, topicGroups]);

  const totalSteps = formSteps.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  const hasQuestions = questions.length > 0;
  const selectedUnit = units.find((unit) => String(unit.id) === selectedUnitId) ?? null;
  const hasSingleUnit = units.length === 1;
  const userPrefix = selectedUnit?.descricao ? buildUserPrefix(selectedUnit.descricao) : "";
  const childNameQuestion = useMemo(() => findChildNameQuestion(questions), [questions]);
  const childName = childNameQuestion ? getAnswer(answers, childNameQuestion.id).texto : "";

  userRef.current = user;

  const loadUnits = async () => {
    const hierarchy = Number(getDataRef.current("hierarquia"));

    if (hierarchy === UserRole.SECRETARY) {
      const response = await getAllUnitByNetworkIdPagedRef.current(Number(getDataRef.current("id_rede")), 1);
      if (!response) return [];
      const list = Array.isArray(response) ? response : response.data ?? [];
      return list.map((unit) => ({ id: unit.id, descricao: unit.descricao }));
    }

    const storedUnitId = Number(getDataRef.current("id_unidade"));
    if (Number.isFinite(storedUnitId) && storedUnitId > 0) {
      const unit = await getUnitByIdRef.current(storedUnitId);
      if (unit?.id) return [{ id: unit.id, descricao: unit.descricao }];
    }

    const userId = Number(getDataRef.current("id"));
    if (!Number.isFinite(userId) || userId <= 0) return [];

    const userUnit = await getUserUnitAndIdByIdUserRef.current(userId);
    if (!userUnit?.id_unidade) return [];

    return [{ id: userUnit.id_unidade, descricao: userUnit.unidade ?? "" }];
  };

  useEffect(() => {
    let active = true;

    const loadForm = async () => {
      setIsFormLoading(true);
      setLoadFailed(false);

      try {
        const patientId = patientUserIdRef.current;
        const [questionsResponse, unitsList] = await Promise.all([
          getPerguntasRef.current(patientId > 0 ? patientId : undefined),
          loadUnits(),
        ]);

        if (!active) return;

        if (!questionsResponse) {
          setQuestions([]);
          setAnswers({});
          setLoadFailed(true);
        } else {
          const nextQuestions = questionsResponse.data ?? [];
          setQuestions(nextQuestions);
          setAnswers(answersFromQuestions(nextQuestions));
          setLoadFailed(false);
        }

        setUnits(unitsList);
        setSelectedUnitId(unitsList[0] ? String(unitsList[0].id) : "");
        setCurrentStep(0);
        setHighestReachedStep(0);
      } finally {
        if (active) setIsFormLoading(false);
      }
    };

    void loadForm();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!isEditMode || totalSteps === 0) return;
    setHighestReachedStep(totalSteps - 1);
  }, [isEditMode, totalSteps]);

  useEffect(() => {
    if (!hasSingleUnit) return;
    setSelectedUnitId(String(units[0].id));
  }, [hasSingleUnit, units]);

  useEffect(() => {
    const previousPrefix = previousUserPrefixRef.current;
    const autoSuffix = buildUserSuffixFromName(childName);
    const prevValue = userRef.current;
    const currentSuffix =
      previousPrefix && prevValue.startsWith(previousPrefix)
        ? prevValue.slice(previousPrefix.length)
        : userPrefix && prevValue.startsWith(userPrefix)
          ? prevValue.slice(userPrefix.length)
          : prevValue;
    const shouldUseAuto = currentSuffix === "" || currentSuffix === lastAutoUserSuffixRef.current;
    const nextSuffix = shouldUseAuto ? autoSuffix : currentSuffix;
    const nextUser = userPrefix ? `${userPrefix}${nextSuffix}` : nextSuffix;

    lastAutoUserSuffixRef.current = autoSuffix;
    previousUserPrefixRef.current = userPrefix;

    if (prevValue === nextUser) return;

    setUser(nextUser);
    setValidatedUser("");
    setVerified(false);
  }, [childName, userPrefix]);

  const generateUser = (value: string) => {
    const valueWithoutPrefix = userPrefix && value.startsWith(userPrefix) ? value.slice(userPrefix.length) : value;
    const formattedName = sanitizeUserSuffix(valueWithoutPrefix);
    const userToSet = userPrefix ? `${userPrefix}${formattedName}` : formattedName;
    setUser(userToSet);
    setValidatedUser("");
    setVerified(false);
  };

  const applyUsernameCheck = async (notifySuccess: boolean) => {
    const userValue = user.trim();
    if (!userValue || userValue === userPrefix) return false;

    const status = await checkUsername(userValue);
    if (userRef.current.trim() !== userValue) return false;

    if (status !== "available") {
      setValidatedUser("");
      setVerified(false);
      if (status === "taken") {
        toast({ title: t("toast_user_title"), description: t("validation_user_unavailable"), variant: "destructive" });
      }
      return false;
    }

    setValidatedUser(userValue);
    setVerified(true);
    if (notifySuccess) {
      toast({ title: t("toast_user_title"), description: t("toast_user_valid", { user: userValue }), variant: "successful" });
    }
    return true;
  };

  const verifyIfUserExists = async () => {
    await applyUsernameCheck(true);
  };

  const ensureAccessCanAdvance = async () => {
    if (!user.trim() || user.trim() === userPrefix) {
      toast({ title: t("toast_title"), description: t("validation_user"), variant: "destructive" });
      return false;
    }

    if (!password.trim()) {
      toast({ title: t("toast_title"), description: t("validation_password"), variant: "destructive" });
      return false;
    }

    if (!selectedUnitId) {
      toast({ title: t("toast_title"), description: t("validation_unit"), variant: "destructive" });
      return false;
    }

    return applyUsernameCheck(false);
  };

  const setAnswerText = (questionId: number, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { texto: value, opcoes: prev[questionId]?.opcoes ?? [] },
    }));
  };

  const setAnswerOption = (questionId: number, optionId: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { texto: prev[questionId]?.texto ?? "", opcoes: [optionId] },
    }));
  };

  const toggleAnswerOption = (questionId: number, optionId: number) => {
    setAnswers((prev) => {
      const current = prev[questionId]?.opcoes ?? [];
      const opcoes = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId];
      return {
        ...prev,
        [questionId]: { texto: prev[questionId]?.texto ?? "", opcoes },
      };
    });
  };

  const isAuthorizationStep = (step: ITopicStep) => normalizeText(step.label).trim() === "autorizacao";

  const verifyTopicStep = (step: ITopicStep) => {
    const requireAll = isAuthorizationStep(step);

    for (const question of step.questions) {
      const error = getQuestionError(question, getAnswer(answers, question.id), { requireAll });
      if (!error) continue;

      const descriptionKey =
        error === "option" ? "validation_option" : error === "email" ? "validation_email" : "validation_required";

      toast({
        title: t("toast_title"),
        description: t(descriptionKey, { question: question.descricao }),
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const verifyAccessStep = () => {
    if (!user.trim() || user.trim() === userPrefix) {
      toast({ title: t("toast_title"), description: t("validation_user"), variant: "destructive" });
      return false;
    }

    if (!password.trim()) {
      toast({ title: t("toast_title"), description: t("validation_password"), variant: "destructive" });
      return false;
    }

    if (!selectedUnitId) {
      toast({ title: t("toast_title"), description: t("validation_unit"), variant: "destructive" });
      return false;
    }

    if (!verified) {
      toast({ title: t("toast_title"), description: t("validation_user_verify"), variant: "destructive" });
      return false;
    }

    if (validatedUser !== user.trim()) {
      toast({ title: t("toast_title"), description: t("validation_user_changed"), variant: "destructive" });
      return false;
    }

    return true;
  };

  const verifyStep = (stepIndex: number) => {
    const step = formSteps[stepIndex];
    if (!step) return true;
    if (step.kind === "topic") return verifyTopicStep(step);
    return verifyAccessStep();
  };

  const verifyData = () => {
    for (let step = 0; step < totalSteps; step += 1) {
      if (formSteps[step]?.kind === "access") continue;
      if (!verifyStep(step)) {
        setCurrentStep(step);
        return false;
      }
    }

    return true;
  };

  const maybeVerifyUser = (stepIndex: number) => {
    if (formSteps[stepIndex]?.kind !== "access") return;
    if (verified && validatedUser === user.trim()) return;
    if (user.trim() && user.trim() !== userPrefix) void verifyIfUserExists();
  };

  const accessStepIndex = formSteps.findIndex((step) => step.kind === "access");

  const blockForwardUntilAccessIsValid = async (targetStep: number) => {
    const isMovingPastAccess = accessStepIndex >= 0 && currentStep <= accessStepIndex && targetStep > accessStepIndex;
    if (!isMovingPastAccess) return true;

    const canAdvance = await ensureAccessCanAdvance();
    if (canAdvance) return true;

    setCurrentStep(accessStepIndex);
    return false;
  };

  const goToNextStep = async () => {
    if (isLastStep) return;

    const canLeave = await blockForwardUntilAccessIsValid(currentStep + 1);
    if (!canLeave) return;
    if (formSteps[currentStep]?.kind !== "access" && !verifyStep(currentStep)) return;

    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    setHighestReachedStep((prev) => Math.max(prev, nextStep));
    maybeVerifyUser(nextStep);
  };

  const goToPreviousStep = () => {
    if (isFirstStep) return;
    setCurrentStep((prev) => prev - 1);
  };

  const goToStep = async (step: number) => {
    if (step === currentStep || step < 0 || step > highestReachedStep) return;

    const canLeave = await blockForwardUntilAccessIsValid(step);
    if (!canLeave) return;

    setCurrentStep(step);
    maybeVerifyUser(step);
  };

  const resetRegistration = () => {
    setAnswers({});
    setUser("");
    setValidatedUser("");
    setPassword("");
    setVerified(false);
    setCurrentStep(0);
    setHighestReachedStep(0);
    lastAutoUserSuffixRef.current = "";
    previousUserPrefixRef.current = "";
    userRef.current = "";
  };

  const handleSubmit = async () => {
    if (disabledBtn) return;

    if (isEditMode) {
      if (!verifyData()) return;

      try {
        setLoad(true);
        setDisabledBtn(true);
        const response = await saveRespostas({
          id_usuario_paciente: patientUserId,
          usuario: patientUsername.trim(),
          senha: "",
          respostas: buildAnswerPayload(questions, answers),
        });
        if (!response) return;

        toast({ title: t("toast_title"), description: t("toast_success_edit"), variant: "successful" });
        navigate("/home");
      } finally {
        setDisabledBtn(false);
        setLoad(false);
      }
      return;
    }

    if (accessStepIndex >= 0 && !(await ensureAccessCanAdvance())) {
      setCurrentStep(accessStepIndex);
      return;
    }

    if (!verifyData()) return;

    try {
      setLoad(true);
      setDisabledBtn(true);

      const response = await saveRespostas({
        id_usuario_paciente: 0,
        usuario: user.trim(),
        senha: password.trim(),
        respostas: buildAnswerPayload(questions, answers),
      });

      if (!response) return;

      toast({ title: t("toast_title"), description: t("toast_success"), variant: "successful" });
      const currentSlots = getCachedResponsibleFreeSlots();
      if (currentSlots != null) rememberResponsibleFreeSlots(currentSlots - 1);
      resetRegistration();
    } finally {
      setDisabledBtn(false);
      setLoad(false);
    }
  };

  const retryLoad = () => {
    setReloadKey((prev) => prev + 1);
  };

  return {
    answers,
    currentStep,
    disabledBtn,
    formSteps,
    generateUser,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    handleSubmit,
    hasQuestions,
    hasSingleUnit,
    isEditMode,
    highestReachedStep,
    isFirstStep,
    isFormLoading,
    isLastStep,
    loadFailed,
    password,
    retryLoad,
    selectedUnitId,
    setAnswerOption,
    setAnswerText,
    setPassword,
    setSelectedUnitId,
    toggleAnswerOption,
    totalSteps,
    units,
    user,
    verifyIfUserExists,
  };
}
