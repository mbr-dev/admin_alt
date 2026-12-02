import * as S from "./styles";
import { ChangeEvent, FormEvent, MouseEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useToast } from "@/data/hooks";
import { Login } from "@/data/services";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

type RecoverStep = "choose" | "request" | "confirm";

interface RecoverPasswordModalProps {
  onClose: () => void;
}

function isRejected(data: unknown): boolean {
  return Boolean(data && typeof data === "object" && "success" in data && (data as { success?: boolean }).success === false);
}

export function RecoverPasswordModal({ onClose }: RecoverPasswordModalProps) {
  const { t } = useTranslation("login");
  const { toast } = useToast();
  const { recoverPassword, confirmPassword } = Login();
  const [step, setStep] = useState<RecoverStep>("choose");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting, onClose]);

  const goTo = (nextStep: RecoverStep) => {
    setError("");
    setStep(nextStep);
  };

  const handleRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextEmail = email.trim();

    if (!nextEmail) {
      setError(t("recover_email_required"));
      return;
    }

    if (!EMAIL_REGEX.test(nextEmail)) {
      setError(t("recover_email_invalid"));
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      const response = await recoverPassword({ email: nextEmail });
      if (!response || isRejected(response)) return;

      setCodeSent(true);
      setStep("confirm");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextEmail = email.trim();
    const nextCode = code.trim();
    const nextPassword = password.trim();
    const nextConfirmation = confirmation.trim();

    if (!nextEmail) {
      setError(t("recover_email_required"));
      return;
    }

    if (!EMAIL_REGEX.test(nextEmail)) {
      setError(t("recover_email_invalid"));
      return;
    }

    if (!nextCode) {
      setError(t("recover_code_required"));
      return;
    }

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

    try {
      setIsSubmitting(true);
      setError("");
      const response = await confirmPassword({
        email: nextEmail,
        codigo: nextCode,
        senha: nextPassword,
      });
      if (!response || isRejected(response)) return;

      toast({ title: t("recover_title"), description: t("recover_success"), variant: "successful" });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const hint = step === "request"
    ? t("recover_request_hint")
    : step === "confirm"
      ? t(codeSent ? "recover_sent_hint" : "recover_confirm_hint")
      : t("recover_choose_hint");

  return (
    <S.Overlay onClick={isSubmitting ? undefined : onClose}>
      <S.Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="recover-password-title"
        aria-describedby="recover-password-hint"
        onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
      >
        <S.Title id="recover-password-title">{t("recover_title")}</S.Title>
        <S.Hint id="recover-password-hint">{hint}</S.Hint>

        {step === "choose" ? (
          <S.ChoiceList>
            <S.ConfirmButton type="button" onClick={() => goTo("request")}>
              {t("recover_no_code")}
            </S.ConfirmButton>
            <S.CancelButton type="button" onClick={() => goTo("confirm")}>
              {t("recover_has_code")}
            </S.CancelButton>
            <S.CancelButton type="button" onClick={onClose}>
              {t("first_access_cancel")}
            </S.CancelButton>
          </S.ChoiceList>
        ) : null}

        {step === "request" ? (
          <S.Form onSubmit={(event: FormEvent<HTMLFormElement>) => void handleRequest(event)}>
            <S.Label htmlFor="recover-email">
              {t("recover_email")}
              <S.Input
                id="recover-email"
                type="email"
                autoComplete="email"
                autoFocus
                value={email}
                disabled={isSubmitting}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "recover-password-error" : "recover-password-hint"}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
              />
            </S.Label>
            {error ? <S.Error id="recover-password-error" role="alert">{error}</S.Error> : null}
            <S.Actions>
              <S.CancelButton type="button" onClick={() => goTo("choose")} disabled={isSubmitting}>
                {t("recover_back")}
              </S.CancelButton>
              <S.ConfirmButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t("loading") : t("recover_send")}
              </S.ConfirmButton>
            </S.Actions>
          </S.Form>
        ) : null}

        {step === "confirm" ? (
          <S.Form onSubmit={(event: FormEvent<HTMLFormElement>) => void handleConfirm(event)}>
            <S.Label htmlFor="recover-confirm-email">
              {t("recover_email")}
              <S.Input
                id="recover-confirm-email"
                type="email"
                autoComplete="email"
                autoFocus
                value={email}
                disabled={isSubmitting}
                aria-invalid={Boolean(error)}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
              />
            </S.Label>

            <S.Label htmlFor="recover-code">
              {t("recover_code")}
              <S.Input
                id="recover-code"
                autoComplete="one-time-code"
                value={code}
                disabled={isSubmitting}
                aria-invalid={Boolean(error)}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setCode(event.target.value);
                  if (error) setError("");
                }}
              />
            </S.Label>

            <S.Label htmlFor="recover-password">
              {t("reset_password_new")}
              <S.PasswordWrap>
                <S.PasswordInput
                  id="recover-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(error)}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => {
                    setPassword(event.target.value);
                    if (error) setError("");
                  }}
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

            <S.Label htmlFor="recover-password-confirm">
              {t("reset_password_confirm")}
              <S.Input
                id="recover-password-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmation}
                disabled={isSubmitting}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "recover-password-error" : "recover-password-hint"}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setConfirmation(event.target.value);
                  if (error) setError("");
                }}
              />
            </S.Label>

            {error ? <S.Error id="recover-password-error" role="alert">{error}</S.Error> : null}

            <S.Actions>
              <S.CancelButton type="button" onClick={() => goTo("choose")} disabled={isSubmitting}>
                {t("recover_back")}
              </S.CancelButton>
              <S.ConfirmButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t("loading") : t("recover_submit")}
              </S.ConfirmButton>
            </S.Actions>
          </S.Form>
        ) : null}
      </S.Dialog>
    </S.Overlay>
  );
}
