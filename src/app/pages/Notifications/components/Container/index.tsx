import * as S from "./styles";
import { DetailModal } from "../DetailModal";
import { LinkedMessage } from "../LinkedMessage";
import { formatNotificationDate } from "../format";
import { Pagination } from "@/components/template";
import { UserRole } from "@/data/constants/user-roles";
import { useStorage } from "@/data/hooks";
import { NotificationService } from "@/data/models";
import { Notification } from "@/data/services";
import { KeyboardEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router";

const PAGE_LIMIT = 20;

interface INotificationItem {
  notice: NotificationService.IUserNotification;
  unread: boolean;
}

export function Container() {
  const { t, i18n } = useTranslation("notifications");
  const { getData } = useStorage();
  const { getAllUserNotifications, turnNotificationUserVisible } = Notification();
  const hierarchy = Number(getData("hierarquia"));
  const userId = Number(getData("id"));
  const [page, setPage] = useState(1);
  const [data, setData] = useState<NotificationService.IGetUserNotificationsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<NotificationService.IUserNotification | null>(null);

  useEffect(() => {
    if (hierarchy !== UserRole.RESPONSIBLE) return;

    let active = true;

    const load = async () => {
      if (!Number.isFinite(userId) || userId <= 0) {
        if (!active) return;
        setHasError(true);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      const response = await getAllUserNotifications(userId, { page, limit: PAGE_LIMIT });
      if (!active) return;
      setHasError(!response);
      setData(response);
      setIsLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
    // getAllUserNotifications é recriado a cada render junto com o axios; a busca depende da página e do usuário.
  }, [hierarchy, page, userId]);

  if (hierarchy !== UserRole.RESPONSIBLE) {
    return <Navigate to="/home" replace />;
  }

  const items: INotificationItem[] = [
    ...(data?.nao_lida ?? []).map((notice) => ({ notice, unread: true })),
    ...(data?.lida ?? []).map((notice) => ({ notice, unread: false })),
  ];
  const totalPages = Math.max(data?.meta.lida.totalPages ?? 0, data?.meta.nao_lida.totalPages ?? 0);

  const markReadLocally = (id: number) => {
    setData((current) => {
      if (!current) return current;
      const notice = current.nao_lida.find((item) => item.id_notificacao_user === id);
      if (!notice) return current;

      return {
        ...current,
        nao_lida: current.nao_lida.filter((item) => item.id_notificacao_user !== id),
        lida: [{ ...notice, status_visualizacao: 1 }, ...current.lida],
      };
    });
  };

  const restoreUnread = (notice: NotificationService.IUserNotification) => {
    setData((current) => {
      if (!current) return current;
      return {
        ...current,
        lida: current.lida.filter((item) => item.id_notificacao_user !== notice.id_notificacao_user),
        nao_lida: [notice, ...current.nao_lida.filter((item) => item.id_notificacao_user !== notice.id_notificacao_user)],
      };
    });
  };

  const handleOpen = (item: INotificationItem) => {
    setSelectedNotice(item.unread ? { ...item.notice, status_visualizacao: 1 } : item.notice);
    if (!item.unread) return;

    markReadLocally(item.notice.id_notificacao_user);
    void turnNotificationUserVisible(item.notice.id_notificacao_user).then((response) => {
      if (response) return;
      restoreUnread(item.notice);
      setSelectedNotice((current) =>
        current?.id_notificacao_user === item.notice.id_notificacao_user ? item.notice : current
      );
    });
  };

  return (
    <S.Container>
      <S.Title>{t("title")}</S.Title>

      {isLoading ? (
        <S.SkeletonList aria-busy="true" aria-label={t("loading")}>
          {Array.from({ length: 6 }).map((_, index) => (
            <S.SkeletonCard key={index} />
          ))}
        </S.SkeletonList>
      ) : hasError ? (
        <S.Empty>{t("load_error")}</S.Empty>
      ) : items.length === 0 ? (
        <S.Empty>{t("empty")}</S.Empty>
      ) : (
        <S.List>
          {items.map((item) => (
            <S.Card
              key={item.notice.id_notificacao_user}
              role="button"
              tabIndex={0}
              aria-label={t("open", { title: item.notice.titulo })}
              onClick={() => handleOpen(item)}
              onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
                if (event.target !== event.currentTarget) return;
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                handleOpen(item);
              }}
            >
              <S.CardTop>
                <S.CardTitle>{item.notice.titulo}</S.CardTitle>
                {item.unread ? <S.Badge>{t("unread_badge")}</S.Badge> : null}
              </S.CardTop>
              <S.Message>
                <LinkedMessage message={item.notice.mensagem} />
              </S.Message>
              <S.Date dateTime={item.notice.data_cadastro}>
                {formatNotificationDate(item.notice.data_cadastro, i18n.language)}
              </S.Date>
            </S.Card>
          ))}
        </S.List>
      )}

      {!isLoading && totalPages > 1 ? (
        <S.PaginationWrap>
          <Pagination numberOfPageButton={totalPages} currentPage={page} onChangePage={setPage} />
        </S.PaginationWrap>
      ) : null}

      {selectedNotice ? <DetailModal notice={selectedNotice} onClose={() => setSelectedNotice(null)} /> : null}
    </S.Container>
  );
}
