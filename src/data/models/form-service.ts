/** Tipo da pergunta. `texto` é campo livre; `unica` é escolha de uma opção. */
export type TInitialFormQuestionType = "texto" | "unica" | (string & {});

export interface IInitialFormOption {
  id: number;
  descricao: string;
  ordem: number;
}

/** Resposta já salva. A lista vem vazia quando a consulta não informa o paciente. */
export interface IInitialFormAnswer {
  id: number;
  id_opcao?: number | null;
  resposta?: string | null;
  resposta_texto?: string | null;
  descricao?: string | null;
}

export interface IInitialFormQuestion {
  id: number;
  topico: string;
  descricao: string;
  tipo: TInitialFormQuestionType;
  ordem: number;
  obrigatoria: number;
  opcoes: IInitialFormOption[];
  respostas: IInitialFormAnswer[];
}

/** Payload de `GET formularioInicial/getPerguntas`. */
export interface IGetInitialFormQuestionsResponse {
  data: IInitialFormQuestion[];
}

export interface IInitialFormAnswerPayload {
  id_pergunta: number;
  id_opcao: number | null;
  resposta_texto: string | null;
}

/** Payload de `POST formularioInicial/saveRespostas`. */
export interface ISaveInitialFormAnswersPayload {
  id_usuario_paciente: number;
  usuario: string;
  senha: string;
  respostas: IInitialFormAnswerPayload[];
}
