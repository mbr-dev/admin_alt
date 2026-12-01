import * as S from "./styles";
import { Notification } from "@/data/services";
import { StudentService } from "@/data/models";
import { UserRole } from "@/data/constants/user-roles";
import { useToast } from "@/data/hooks";
import { ChangeEvent, FormEvent, MouseEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface ICreateNotificationModalProps {
  student: StudentService.IStudent;
  onClose: () => void;
}

const PRIORITY_LEVELS = [1, 2, 3] as const;

export function CreateNotificationModal({ student, onClose }: ICreateNotificationModalProps) {
  const { t } = useTranslation("students");
  const { toast } = useToast();
  const { createNotification } = Notification();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const titulo = title.trim();
    const mensagem = message.trim();
    if (!titulo || !mensagem) {
      toast({ title: t("toast_title"), description: t("notification_required"), variant: "destructive" });
      return;
    }

    const responsibleId = student.id_usuario_responsavel;
    const recipientId = responsibleId != null && responsibleId > 0 ? responsibleId : student.id_usuario;

    setIsSubmitting(true);
    const response = await createNotification({
      id_usuarios: [recipientId],
      id_hierarquia: UserRole.RESPONSIBLE,
      titulo,
      mensagem,
      prioridade: priority,
    });
    setIsSubmitting(false);
    if (!response) return;

    toast({
      title: t("toast_title"),
      description: t("toast_notification_success", { name: student.nome }),
      variant: "successful",
    });
    onClose();
  };

  return (
    <S.Overlay onClick={onClose}>
      <S.Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-notification-title"
        onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
      >
        <S.Title id="create-notification-title">{t("create_notification_title")}</S.Title>
        <S.StudentName>{student.nome}</S.StudentName>
        <S.Hint>{t("create_notification_hint")}</S.Hint>
        <S.Form onSubmit={handleSubmit}>
          <S.Field>
            {t("notification_title_label")}
            <S.Input
              value={title}
              maxLength={120}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)}
              disabled={isSubmitting}
            />
          </S.Field>
          <S.Field>
            {t("notification_message_label")}
            <S.TextArea
              value={message}
              maxLength={500}
              onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
              disabled={isSubmitting}
            />
          </S.Field>
          <S.Field>
            {t("notification_priority_label")}
            <S.Select
              value={priority}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => setPriority(Number(event.target.value))}
              disabled={isSubmitting}
            >
              {PRIORITY_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {t("notification_priority_option", { level })}
                </option>
              ))}
            </S.Select>
          </S.Field>
          <S.Actions>
            <S.Button type="button" $variant="secondary" onClick={onClose} disabled={isSubmitting}>
              {t("button_cancel")}
            </S.Button>
            <S.Button type="submit" $variant="primary" disabled={isSubmitting}>
              {isSubmitting ? t("notification_sending") : t("button_confirm")}
            </S.Button>
          </S.Actions>
        </S.Form>
      </S.Dialog>
    </S.Overlay>
  );
}
