import * as S from "./styles";
import { ChangeEvent, MouseEvent, useEffect, useRef, useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { FormService } from "@/data/models";
import { getAnswer, getQuestionKind, isQuestionRequired, sortOptions, usesLongText } from "./helpers/questions";
import { useFormChild } from "./hook";

function QuestionField({
  question,
  texto,
  opcoes,
  onTextChange,
  onOptionChange,
  onToggleOption,
}: {
  question: FormService.IInitialFormQuestion;
  texto: string;
  opcoes: number[];
  onTextChange: (value: string) => void;
  onOptionChange: (optionId: number) => void;
  onToggleOption: (optionId: number) => void;
}) {
  const kind = getQuestionKind(question);
  const required = isQuestionRequired(question);
  const fieldId = `question-${question.id}`;
  const requiredMark = required ? <S.RequiredMark aria-hidden="true">*</S.RequiredMark> : null;

  if (kind === "unica" || kind === "multipla") {
    return (
      <S.QuestionCard>
        <S.OptionsFieldset aria-required={required}>
          <S.QuestionLegend>
            {question.descricao}
            {requiredMark}
          </S.QuestionLegend>
          <S.OptionsGroup>
            {sortOptions(question.opcoes).map((option) => {
              const checked = opcoes.includes(option.id);
              return (
                <S.OptionLabel key={option.id} htmlFor={`${fieldId}-${option.id}`}>
                  <S.OptionInput
                    id={`${fieldId}-${option.id}`}
                    type={kind === "multipla" ? "checkbox" : "radio"}
                    name={fieldId}
                    checked={checked}
                    onChange={() => (kind === "multipla" ? onToggleOption(option.id) : onOptionChange(option.id))}
                  />
                  {option.descricao}
                </S.OptionLabel>
              );
            })}
          </S.OptionsGroup>
        </S.OptionsFieldset>
      </S.QuestionCard>
    );
  }

  const inputType = kind === "data" ? "date" : kind === "email" ? "email" : kind === "telefone" ? "tel" : kind === "numero" ? "number" : "text";
  const isBirthDate = kind === "data" && question.descricao.toLowerCase().includes("nascimento");

  return (
    <S.QuestionCard>
      <S.QuestionLabel htmlFor={fieldId}>
        {question.descricao}
        {requiredMark}
      </S.QuestionLabel>
      {usesLongText(question) ? (
        <S.TextArea
          id={fieldId}
          rows={5}
          value={texto}
          aria-required={required}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onTextChange(event.target.value)}
        />
      ) : (
        <S.Input
          id={fieldId}
          type={inputType}
          value={texto}
          aria-required={required}
          max={isBirthDate ? new Date().toISOString().split("T")[0] : undefined}
          inputMode={kind === "numero" ? "decimal" : undefined}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onTextChange(event.target.value)}
        />
      )}
    </S.QuestionCard>
  );
}

interface IFormChildProps {
  patientUserId?: number;
  patientUsername?: string;
}

export function FormChild({ patientUserId = 0, patientUsername = "" }: IFormChildProps) {
  const { t } = useTranslation("childRegistration");
  const props = useFormChild(patientUserId, patientUsername);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const formTopRef = useRef<HTMLDivElement>(null);
  const skipInitialScrollRef = useRef(true);
  const currentStepData = props.formSteps[props.currentStep];

  useEffect(() => {
    if (skipInitialScrollRef.current) {
      skipInitialScrollRef.current = false;
      return;
    }

    formTopRef.current?.scrollIntoView({ block: "start" });
  }, [props.currentStep]);

  const renderTopicStep = () => {
    if (!currentStepData || currentStepData.kind !== "topic") return null;

    return (
      <S.Section>
        <S.SectionTitle>{currentStepData.label}</S.SectionTitle>
        <S.QuestionList>
          {currentStepData.questions.map((question) => {
            const answer = getAnswer(props.answers, question.id);
            return (
              <QuestionField
                key={question.id}
                question={question}
                texto={answer.texto}
                opcoes={answer.opcoes}
                onTextChange={(value) => props.setAnswerText(question.id, value)}
                onOptionChange={(optionId) => props.setAnswerOption(question.id, optionId)}
                onToggleOption={(optionId) => props.toggleAnswerOption(question.id, optionId)}
              />
            );
          })}
        </S.QuestionList>
      </S.Section>
    );
  };

  const renderAccessStep = () => (
    <S.Section>
      <S.SectionTitle>{t("section_access")}</S.SectionTitle>
      <S.FieldHint id="app-access-hint">{t("section_access_hint")}</S.FieldHint>
      <S.Grid>
        <S.Label htmlFor="child-user">
          {t("field_user")}
          <S.Input
            id="child-user"
            value={props.user}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="app-access-hint"
            onChange={(event: ChangeEvent<HTMLInputElement>) => props.generateUser(event.target.value)}
            onBlur={() => void props.verifyIfUserExists()}
          />
        </S.Label>

        <S.Label htmlFor="child-password">
          {t("field_password")}
          <S.PasswordWrap>
            <S.PasswordInput
              id="child-password"
              type={showPassword ? "text" : "password"}
              value={props.password}
              autoComplete="new-password"
              onChange={(event: ChangeEvent<HTMLInputElement>) => props.setPassword(event.target.value)}
            />
            <S.ButtonEyes
              type="button"
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.preventDefault();
                event.stopPropagation();
                setShowPassword((prev) => !prev);
              }}
              aria-label={showPassword ? t("hide_password") : t("show_password")}
              aria-pressed={showPassword}
            >
              {showPassword ? <FaRegEyeSlash aria-hidden={true} /> : <FaRegEye aria-hidden={true} />}
            </S.ButtonEyes>
          </S.PasswordWrap>
        </S.Label>

        <S.Label htmlFor="child-unit">
          {t("field_unit")}
          <S.Select
            id="child-unit"
            value={props.selectedUnitId}
            disabled={props.hasSingleUnit}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => props.setSelectedUnitId(event.target.value)}
          >
            {props.units.length === 0 && <option value="">{t("empty_units")}</option>}
            {props.units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.descricao || t("empty_units")}
              </option>
            ))}
          </S.Select>
        </S.Label>
      </S.Grid>
    </S.Section>
  );

  if (props.isFormLoading) {
    return (
      <S.Container>
        <S.FormSkeletonCard aria-hidden="true">
          <S.FormSkeletonLine />
          <S.FormSkeletonLine />
          <S.FormSkeletonGrid>
            <S.FormSkeletonLine />
            <S.FormSkeletonLine />
            <S.FormSkeletonLine />
            <S.FormSkeletonLine />
          </S.FormSkeletonGrid>
        </S.FormSkeletonCard>
      </S.Container>
    );
  }

  return (
    <S.Container>
      <S.FormCard ref={formTopRef}>
        <S.Header>
          <S.FormTitle>{props.isEditMode ? t("page_title_edit") : t("page_title")}</S.FormTitle>
        </S.Header>

        <S.Intro>
          <S.IntroParagraph>{t("intro_family")}</S.IntroParagraph>
          <S.IntroParagraph>{t("intro_not_diagnosis")}</S.IntroParagraph>
          <S.IntroParagraph>{t("intro_confidential")}</S.IntroParagraph>
        </S.Intro>

        {!props.hasQuestions ? (
          <S.EmptyState>
            {t("empty_questions")}
            <S.Button type="button" $variant="primary" onClick={props.retryLoad}>
              {t("button_retry")}
            </S.Button>
          </S.EmptyState>
        ) : (
          <>
            <S.StepProgress>
              <S.StepProgressText>
                {t("step_progress", {
                  current: props.currentStep + 1,
                  total: props.totalSteps,
                  label: currentStepData?.label,
                })}
              </S.StepProgressText>

              <S.StepsList aria-label={t("step_progress_aria")}>
                {props.formSteps.map((step, index) => {
                  const isActive = index === props.currentStep;
                  const isReached = index <= props.highestReachedStep;
                  const isClickable = isReached && !isActive;
                  const isFilled = isReached && !isActive;

                  return (
                    <S.StepItem key={step.key}>
                      <S.StepButton
                        type="button"
                        disabled={!isReached}
                        $active={isActive}
                        $completed={isFilled}
                        $clickable={isClickable}
                        aria-current={isActive ? "step" : undefined}
                        aria-label={isActive ? step.label : t("step_go_to", { label: step.label })}
                        onClick={() => props.goToStep(index)}
                      >
                        <S.StepCircle $active={isActive} $completed={isFilled}>
                          {index + 1}
                        </S.StepCircle>
                        <S.StepLabel>{step.label}</S.StepLabel>
                      </S.StepButton>
                      {index < props.formSteps.length - 1 && <S.StepConnector $completed={index < props.highestReachedStep} />}
                    </S.StepItem>
                  );
                })}
              </S.StepsList>
            </S.StepProgress>

            <S.Sections>
              {currentStepData?.kind === "access" ? renderAccessStep() : renderTopicStep()}
            </S.Sections>

            <S.Footer>
              <S.FooterActions>
                {!props.isFirstStep ? (
                  <S.Button type="button" $variant="secondary" onClick={props.goToPreviousStep}>
                    {t("button_previous")}
                  </S.Button>
                ) : null}

                {props.isLastStep ? (
                  <S.Button type="button" $variant="primary" onClick={() => void props.handleSubmit()} disabled={props.disabledBtn}>
                    {t("button_confirm")}
                  </S.Button>
                ) : (
                  <S.Button type="button" $variant="primary" onClick={props.goToNextStep}>
                    {t("button_next")}
                  </S.Button>
                )}
              </S.FooterActions>
            </S.Footer>
          </>
        )}
      </S.FormCard>
    </S.Container>
  );
}
