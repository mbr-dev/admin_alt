import { FormService } from "@/data/models";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface IFormAnswer {
  texto: string;
  opcoes: number[];
}

export type TFormAnswers = Record<number, IFormAnswer>;

export type TQuestionKind = "texto" | "data" | "email" | "telefone" | "numero" | "unica" | "multipla";

export type TQuestionError = "required" | "option" | "email";

export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function getQuestionKind(question: FormService.IInitialFormQuestion): TQuestionKind {
  const tipo = normalizeText(question.tipo);

  if (tipo.includes("multi")) return "multipla";
  if (tipo === "unica" || tipo === "radio" || tipo === "select") return "unica";
  if (tipo === "numero" || tipo === "number" || tipo === "input_number") return "numero";
  if (tipo === "data" || tipo === "date") return "data";
  if (tipo === "email") return "email";
  if (tipo === "telefone" || tipo === "phone") return "telefone";

  const description = normalizeText(question.descricao);
  if (question.opcoes.length > 0) return "unica";
  if (description.includes("email")) return "email";
  if (description.includes("telefone") || description.includes("celular") || description.includes("whatsapp")) return "telefone";
  if (description.includes("data")) return "data";
  return "texto";
}

export function usesLongText(question: FormService.IInitialFormQuestion) {
  if (getQuestionKind(question) !== "texto") return false;

  const description = normalizeText(question.descricao);
  return (
    description.length > 90 ||
    description.includes("descreva") ||
    description.includes("observ") ||
    description.includes("relato") ||
    description.includes("conte ")
  );
}

export function isChildNameQuestion(question: FormService.IInitialFormQuestion) {
  const description = normalizeText(question.descricao);
  return description.includes("nome") && (description.includes("crianca") || description.includes("paciente") || description.includes("aluno"));
}

export function findChildNameQuestion(questions: FormService.IInitialFormQuestion[]) {
  return [...questions].sort((left, right) => left.ordem - right.ordem).find(isChildNameQuestion) ?? null;
}

export function groupQuestionsByTopic(questions: FormService.IInitialFormQuestion[]) {
  const sorted = [...questions].sort((left, right) => left.ordem - right.ordem);
  const groups = new Map<string, FormService.IInitialFormQuestion[]>();
  const order: string[] = [];

  sorted.forEach((question) => {
    if (!groups.has(question.topico)) {
      groups.set(question.topico, []);
      order.push(question.topico);
    }

    groups.get(question.topico)?.push(question);
  });

  return order.map((topic) => ({
    topic,
    questions: groups.get(topic) ?? [],
  }));
}

export function getAnswer(answers: TFormAnswers, questionId: number): IFormAnswer {
  return answers[questionId] ?? { texto: "", opcoes: [] };
}

export function isQuestionRequired(question: FormService.IInitialFormQuestion) {
  return question.obrigatoria === 1;
}

export function getQuestionError(
  question: FormService.IInitialFormQuestion,
  answer: IFormAnswer,
  options?: { requireAll?: boolean }
): TQuestionError | null {
  const kind = getQuestionKind(question);
  const hasOption = answer.opcoes.length > 0;
  const text = answer.texto.trim();
  const required = options?.requireAll === true || isQuestionRequired(question);

  if (kind === "unica" || kind === "multipla") {
    if (required && !hasOption) return "option";
    return null;
  }

  if (required && !text) return "required";
  if (kind === "email" && text && !EMAIL_REGEX.test(text)) return "email";
  return null;
}

export function answersFromQuestions(questions: FormService.IInitialFormQuestion[]): TFormAnswers {
  return questions.reduce<TFormAnswers>((result, question) => {
    const texto = question.respostas
      .map((item) => item.resposta ?? item.resposta_texto ?? "")
      .find((value) => value.trim()) ?? "";
    const opcoes = question.respostas
      .map((item) => item.id_opcao)
      .filter((id): id is number => typeof id === "number");

    if (!texto && opcoes.length === 0) return result;

    result[question.id] = { texto, opcoes };
    return result;
  }, {});
}

export function buildAnswerPayload(
  questions: FormService.IInitialFormQuestion[],
  answers: TFormAnswers
): FormService.IInitialFormAnswerPayload[] {
  return questions.flatMap((question): FormService.IInitialFormAnswerPayload[] => {
    const answer = getAnswer(answers, question.id);
    const kind = getQuestionKind(question);

    if (kind === "unica" || kind === "multipla") {
      return answer.opcoes.map((id_opcao) => ({
        id_pergunta: question.id,
        id_opcao,
        resposta_texto: null,
      }));
    }

    const resposta = answer.texto.trim();
    return resposta
      ? [{ id_pergunta: question.id, id_opcao: null, resposta_texto: resposta }]
      : [];
  });
}

export function sortOptions(options: FormService.IInitialFormOption[]) {
  return [...options].sort((left, right) => left.ordem - right.ordem);
}
