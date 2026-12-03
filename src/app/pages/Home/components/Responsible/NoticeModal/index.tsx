import * as S from "./styles";
import { HomeService } from "@/data/models";
import { formatResponsibleDate } from "../format";
import { MouseEvent, useEffect, useRef } from "react";
import { FaBell, FaXmark } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

interface INoticeModalProps {
  notice: HomeService.IResponsibleHomeNotification;
  onClose: () => void;
}

const HTTPS_LINK = /https:\/\/[^\s]+/g;

function splitHttpsLinks(message: string) {
  const parts: Array<{ type: "text" | "link"; value: string }> = [];
  let lastIndex = 0;

  for (const match of message.matchAll(HTTPS_LINK)) {
    const index = match.index ?? 0;
    const raw = match[0];
    const href = raw.replace(/[.,;:!?)]+$/, "");

    if (index > lastIndex) {
      parts.push({ type: "text", value: message.slice(lastIndex, index) });
    }

    parts.push({ type: "link", value: href });

    const trailing = raw.slice(href.length);
    if (trailing) parts.push({ type: "text", value: trailing });

    lastIndex = index + raw.length;
  }

  if (lastIndex < message.length) {
    parts.push({ type: "text", value: message.slice(lastIndex) });
  }

  return parts;
}

function NoticeMessage({ message }: { message: string }) {
  return splitHttpsLinks(message).map((part, index) => {
    if (part.type === "text") return <span key={`${part.type}-${index}`}>{part.value}</span>;

    return (
      <S.Link key={`${part.type}-${index}`} href={part.value} target="_blank" rel="noopener noreferrer">
        {part.value}
      </S.Link>
    );
  });
}

export function NoticeModal({ notice, onClose }: INoticeModalProps) {
  const { t, i18n } = useTranslation("home");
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
        aria-labelledby="notice-modal-title"
        aria-describedby="notice-modal-message"
        onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
      >
        <S.CloseIconButton type="button" aria-label={t("responsible_notice_close")} onClick={onClose}>
          <FaXmark aria-hidden />
        </S.CloseIconButton>
        <S.Header>
          <S.Icon aria-hidden>
            <FaBell />
          </S.Icon>
          <S.HeaderText>
            <S.TitleRow>
              <S.Title id="notice-modal-title">{notice.titulo}</S.Title>
              {notice.status_visualizacao === 0 ? <S.Badge>{t("responsible_notice_new")}</S.Badge> : null}
            </S.TitleRow>
            <S.Date dateTime={notice.data_cadastro}>{formatResponsibleDate(notice.data_cadastro, i18n.language)}</S.Date>
          </S.HeaderText>
        </S.Header>
        <S.Message id="notice-modal-message">
          <NoticeMessage message={notice.mensagem} />
        </S.Message>
        <S.Footer>
          <S.CloseButton type="button" onClick={onClose}>
            {t("responsible_notice_close")}
          </S.CloseButton>
        </S.Footer>
      </S.Dialog>
    </S.Overlay>
  );
}
