export interface IResponsibleAddress {
  logradouro: string;
  numero: string;
  complemento: string;
  cep: string;
  bairro: string;
  regiao: string;
  tipo: string;
}

export interface IResponsibleContact {
  nome_responsavel: string;
  contato: string;
  tipo: string;
}

export interface IResponsibleProfile {
  id: number;
  id_usuario: number;
  usuario: string;
  nome: string;
  email: string;
  data_nascimento: string;
  cpf_cnpj: string;
  endereco: IResponsibleAddress;
  contato: IResponsibleContact;
}

export interface IResponsibleUpdatePayload extends Omit<IResponsibleProfile, "data_nascimento" | "contato"> {
  data_nascimento: string | null;
  contato: IResponsibleContact | null;
  senha?: string;
}

export interface IProfileService {
  id: number;
  id_usuario: number;
  id_hierarquia: number;
  usuario: string;
  nome: string;
  email?: string;
  moeda?: number;
  data_nascimento?: string;
  id_avatar: number;
  link: string;
  tempo_acesso: number;
  turma?: string;
  turmas?: any[];
  unidade?: string;
  unidades: any[];
  xp?: number;
  status: number;
  data_cadastro: string;
}