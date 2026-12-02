export interface ICreateNotificationPayload {
  id_usuarios: number[];
  id_hierarquia: number;
  titulo: string;
  mensagem: string;
  prioridade: number;
}

export type TNotificationReadFilter = "lida" | "nao_lida";

export interface IGetUserNotificationsParams {
  page?: number;
  limit?: number;
  filtro?: TNotificationReadFilter;
}

export interface IUserNotification {
  id: number;
  id_notificacao_user: number;
  id_usuario: number;
  titulo: string;
  mensagem: string;
  prioridade: number;
  id_hierarquia: number;
  status_visualizacao: number;
  data_visualizacao: string;
  status: number;
  data_cadastro: string;
}

export interface INotificationListMeta {
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface IGetUserNotificationsResponse {
  lida: IUserNotification[];
  nao_lida: IUserNotification[];
  meta: {
    page: number;
    limit: number;
    lida: INotificationListMeta;
    nao_lida: INotificationListMeta;
  };
}

export interface ICountNotificationResponse {
  data?: number;
  count?: number;
  success?: boolean;
}
