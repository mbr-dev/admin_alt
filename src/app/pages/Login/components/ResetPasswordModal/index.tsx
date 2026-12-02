import * as S from "./styles";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useStorage, useToast } from "@/data/hooks";
import { Profile } from "@/data/services";

const MIN_PASSWORD_LENGTH = 6;

interface ResetPasswordModalProps {
  onSuccess: () => void;
}

export function ResetPasswordModal({ onSuccess }: ResetPasswordModalProps) {
  const { t } = useTranslation("login");
  const { getData } = useStorage();
  const { toast } = useToast();
  const { getResponsibleProfile, updateResponsibleProfile } = Profile();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const blockDismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
    };

    document.addEventListener("keydown", blockDismiss);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", blockDismiss);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextPassword = password.trim();
    const nextConfirmation = confirmation.trim();

    if (!nextPassword) {
      setError(t("reset_password_required"));
      return;
    }

    if (nextPassword.length < MIN_PASSWORD_LENGTH) {
      setError(t("reset_password_min"));
      return;
    }

    if (nextPassword !== nextConfirmation) {
      setError(t("reset_password_mismatch"));
      return;
    }

    const userId = Number(getData("id"));
    if (!Number.isFinite(userId) || userId <= 0) {
      toast({ title: t("reset_password_title"), description: t("reset_password_error"), variant: "destructive" });
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      const profile = await getResponsibleProfile();
      const response = await updateResponsibleProfile({
        id: Number(profile?.id) || 0,
        id_usuario: Number(profile?.id_usuario) || userId,
        usuario: profile?.usuario || String(getData("usuario") ?? "").trim(),
        nome: profile?.nome || String(getData("nome") ?? "").trim(),
        email: profile?.email || String(getData("email") ?? "").trim(),
        data_nascimento: profile?.data_nascimento ?? "",
        cpf_cnpj: profile?.cpf_cnpj ?? "",
        endereco: profile?.endereco ?? {
          logradouro: "",
          numero: "",
          complemento: "",
          cep: "",
          bairro: "",
          regiao: "",
          tipo: "residencial",
        },
        contato: profile?.contato ?? {
          nome_responsavel: "",
          contato: "",
          tipo: "residencial",
        },
        senha: nextPassword,
      });

      if (!response) return;
      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <S.Overlay>
      <S.Dialog role="dialog" aria-modal="true" aria-labelledby="reset-password-title">
        <S.Title id="reset-password-title">{t("reset_password_title")}</S.Title>
        <S.Hint>{t("reset_password_hint")}</S.Hint>

        <S.Form onSubmit={(event: FormEvent<HTMLFormElement>) => void handleSubmit(event)}>
          <S.Label htmlFor="reset-password">
            {t("reset_password_new")}
            <S.PasswordWrap>
              <S.PasswordInput
                id="reset-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                disabled={isSubmitting}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
              />
              <S.ButtonEyes
                type="button"
                disabled={isSubmitting}
                aria-label={showPassword ? t("hide_password") : t("show_password")}
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? <FaRegEyeSlash aria-hidden={true} /> : <FaRegEye aria-hidden={true} />}
              </S.ButtonEyes>
            </S.PasswordWrap>
          </S.Label>

          <S.Label htmlFor="reset-password-confirm">
            {t("reset_password_confirm")}
            <S.Input
              id="reset-password-confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirmation}
              disabled={isSubmitting}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setConfirmation(event.target.value)}
            />
          </S.Label>

          {error ? <S.Error role="alert">{error}</S.Error> : null}

          <S.Actions>
            <S.ConfirmButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? t("loading") : t("reset_password_submit")}
            </S.ConfirmButton>
          </S.Actions>
        </S.Form>
      </S.Dialog>
    </S.Overlay>
  );
}
