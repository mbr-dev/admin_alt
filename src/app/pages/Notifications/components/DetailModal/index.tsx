import * as S from "./styles";
import { LinkedMessage } from "../LinkedMessage";
import { formatNotificationDate } from "../format";
import { NotificationService } from "@/data/models";
import { MouseEvent, useEffect, useRef } from "react";
import { FaBell, FaXmark } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

interface IDetailModalProps {
  notice: NotificationService.IUserNotification;
  onClose: () => void;
}

export function DetailModal({ notice, onClose }: IDetailModalProps) {
  const { t, i18n } = useTranslation("notifications");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <S.Overlay onClick={onClose}>
      <S.Dialog
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-detail-title"
        aria-describedby="notification-detail-message"
        onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
      >
        <S.CloseIconButton type="button" aria-label={t("close")} onClick={onClose}>
          <FaXmark aria-hidden />
        </S.CloseIconButton>
        <S.Header>
          <S.Icon aria-hidden>
            <FaBell />
          </S.Icon>
          <S.HeaderText>
            <S.Title id="notification-detail-title">{notice.titulo}</S.Title>
            <S.Date dateTime={notice.data_cadastro}>{formatNotificationDate(notice.data_cadastro, i18n.language)}</S.Date>
          </S.HeaderText>
        </S.Header>
        <S.Message id="notification-detail-message">
          <LinkedMessage message={notice.mensagem} />
        </S.Message>
        <S.Footer>
          <S.CloseButton type="button" onClick={onClose}>
            {t("close")}
          </S.CloseButton>
        </S.Footer>
      </S.Dialog>
    </S.Overlay>
  );
}
