import { useCallback } from "react";
import { extractApiErrorMessage } from "@/data/constants";
import { useApi, useToast } from "@/data/hooks";
import { NotificationService } from "@/data/models";

export const NOTIFICATION_COUNT_REFRESH_EVENT = "notification-count-refresh";

function readCountValue(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, Math.trunc(value));
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
    return Math.max(0, Math.trunc(Number(value)));
  }
  return null;
}

function normalizeNotificationCount(data: unknown): number | null {
  const direct = readCountValue(data);
  if (direct != null) return direct;
  if (!data || typeof data !== "object") return null;

  const record = data as NotificationService.ICountNotificationResponse;
  if (record.success === false) return null;
  return readCountValue(record.data) ?? readCountValue(record.count);
}

const EMPTY_META: NotificationService.INotificationListMeta = {
  totalItems: 0,
  totalPages: 0,
  hasNextPage: false,
};

function normalizeNotifications(
  data: Partial<NotificationService.IGetUserNotificationsResponse> | null | undefined
): NotificationService.IGetUserNotificationsResponse | null {
  if (!data || typeof data !== "object") return null;

  return {
    lida: Array.isArray(data.lida) ? data.lida : [],
    nao_lida: Array.isArray(data.nao_lida) ? data.nao_lida : [],
    meta: {
      page: data.meta?.page ?? 1,
      limit: data.meta?.limit ?? 20,
      lida: data.meta?.lida ?? EMPTY_META,
      nao_lida: data.meta?.nao_lida ?? EMPTY_META,
    },
  };
}

export function Notification() {
  const { api, get_error } = useApi();
  const { toast } = useToast();

  const createNotification = useCallback(
    async (dataToSend: NotificationService.ICreateNotificationPayload) => {
      try {
        const { data } = await api.post("notification/createNotification", dataToSend);

        if (data && typeof data === "object" && "success" in data && (data as { success?: boolean }).success === false) {
          const msg = extractApiErrorMessage(data) ?? "Não foi possível enviar a notificação.";
          toast({ title: "Notificação", description: msg, variant: "destructive" });
          return null;
        }

        return data ?? {};
      } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Notificação", description: errorMessage, variant: "destructive" });
        return null;
      }
    },
    [api, get_error, toast]
  );

  const getAllUserNotifications = useCallback(
    async (
      id: number,
      params?: NotificationService.IGetUserNotificationsParams
    ): Promise<NotificationService.IGetUserNotificationsResponse | null> => {
      try {
        const searchParams = new URLSearchParams();
        if (params?.page != null) searchParams.set("page", String(params.page));
        if (params?.limit != null) searchParams.set("limit", String(params.limit));
        if (params?.filtro) searchParams.set("filtro", params.filtro);

        const query = searchParams.toString();
        const url = query
          ? `notification/getAllUserNotifications/${id}?${query}`
          : `notification/getAllUserNotifications/${id}`;
        const { data } = await api.get<NotificationService.IGetUserNotificationsResponse>(url);

        return normalizeNotifications(data);
      } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Notificação", description: errorMessage, variant: "destructive" });
        return null;
      }
    },
    [api, get_error, toast]
  );

  const turnNotificationUserVisible = useCallback(async (id: number) => {
    try {
      const { data } = await api.patch(`notificationUser/turnNotificationUserVisible/${id}`);

      if (data && typeof data === "object" && "success" in data && (data as { success?: boolean }).success === false) {
        const msg = extractApiErrorMessage(data) ?? "Não foi possível marcar a notificação como lida.";
        toast({ title: "Notificação", description: msg, variant: "destructive" });
        return null;
      }

      window.dispatchEvent(new Event(NOTIFICATION_COUNT_REFRESH_EVENT));
      return data ?? true;
    } catch (error) {
      const errorMessage = get_error(error);
      console.log(errorMessage);
      toast({ title: "Notificação", description: errorMessage, variant: "destructive" });
      return null;
    }
  }, [api, get_error, toast]);

  const countNotification = useCallback(async (id: number): Promise<number | null> => {
    try {
      const { data } = await api.get<number | NotificationService.ICountNotificationResponse>(`notification/countNotification/${id}`);
      const count = normalizeNotificationCount(data);

      if (count == null) {
        const msg = extractApiErrorMessage(data) ?? "Não foi possível consultar as notificações.";
        toast({ title: "Notificação", description: msg, variant: "destructive" });
        return null;
      }

      return count;
    } catch (error) {
      const errorMessage = get_error(error);
      console.log(errorMessage);
      toast({ title: "Notificação", description: errorMessage, variant: "destructive" });
      return null;
    }
  }, [api, get_error, toast]);

  return { createNotification, getAllUserNotifications, turnNotificationUserVisible, countNotification };
}
