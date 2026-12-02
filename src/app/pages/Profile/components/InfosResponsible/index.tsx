import * as S from "./styles";
import { ChangeEvent, MouseEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BarChart3, Bell, UserPlus, Users } from "lucide-react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useMain, useStorage, useToast } from "@/data/hooks";
import { Profile, User } from "@/data/services";
import { ProfileService } from "@/data/models";
import { useProfile } from "../../hook";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

function toDateInput(value: string | null | undefined): string {
  if (!value) return "";
  const date = value.split("T")[0];
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
}

const permissionItems = [
  { key: "viewReports", icon: BarChart3 },
  { key: "receiveNotifications", icon: Bell },
  { key: "followChildren", icon: Users },
  { key: "manageChildren", icon: UserPlus },
] as const;

function PermissionsCard() {
  const { t } = useTranslation("profile");

  return (
    <S.Card>
      <S.Title>{t("permissions.title")}</S.Title>
      <S.PermissionList>
        {permissionItems.map((item) => {
          const Icon = item.icon;

          return (
            <S.PermissionItem key={item.key}>
              <S.PermissionIcon>
                <Icon aria-hidden={true} />
              </S.PermissionIcon>
              <p>{t(`permissions.${item.key}`)}</p>
            </S.PermissionItem>
          );
        })}
      </S.PermissionList>
    </S.Card>
  );
}

export function InfosResponsible() {
  const { t } = useTranslation("profile");
  const profileContext = useProfile();
  const { setLoad } = useMain();
  const { getData, setData } = useStorage();
  const { toast } = useToast();
  const { updateResponsibleProfile } = Profile();
  const { checkUsername } = User();
  const responsibleData = profileContext.userData as ProfileService.IResponsibleProfile | null;

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [contato, setContato] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setUsuario(responsibleData?.usuario ?? "");
    setNome(responsibleData?.nome ?? "");
    setEmail(responsibleData?.email ?? "");
    setDataNascimento(toDateInput(responsibleData?.data_nascimento));
    setContato(responsibleData?.contato?.contato ?? "");
    setSenha("");
    setShowPassword(false);
  }, [responsibleData]);

  const handleSave = async () => {
    const trimmedUser = usuario.trim();
    const trimmedName = nome.trim();
    const trimmedEmail = email.trim();
    const trimmedContact = contato.trim();
    const trimmedPassword = senha.trim();
    const userId = Number(responsibleData?.id_usuario ?? getData("id"));
    const currentUser = String(responsibleData?.usuario ?? getData("usuario") ?? "").trim();

    if (!trimmedUser) {
      toast({ title: t("responsible_edit_title"), description: t("responsible_required_user"), variant: "destructive" });
      return;
    }

    if (!trimmedName) {
      toast({ title: t("responsible_edit_title"), description: t("responsible_required_name"), variant: "destructive" });
      return;
    }

    if (!trimmedEmail) {
      toast({ title: t("responsible_edit_title"), description: t("responsible_required_email"), variant: "destructive" });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      toast({ title: t("responsible_edit_title"), description: t("responsible_invalid_email"), variant: "destructive" });
      return;
    }

    if (trimmedPassword && trimmedPassword.length < MIN_PASSWORD_LENGTH) {
      toast({ title: t("responsible_edit_title"), description: t("responsible_password_min"), variant: "destructive" });
      return;
    }

    try {
      setLoad(true);

      if (trimmedUser !== currentUser) {
        const usernameCheck = await checkUsername(trimmedUser);
        if (usernameCheck !== "available") {
          if (usernameCheck === "taken") {
            toast({ title: t("responsible_edit_title"), description: t("responsible_user_taken"), variant: "destructive" });
          }
          return;
        }
      }

      const response = await updateResponsibleProfile({
        id: Number(responsibleData?.id) || 0,
        id_usuario: userId,
        usuario: trimmedUser,
        nome: trimmedName,
        email: trimmedEmail,
        data_nascimento: dataNascimento ? new Date(`${dataNascimento}T00:00:00`).toISOString() : null,
        cpf_cnpj: responsibleData?.cpf_cnpj ?? "",
        endereco: responsibleData?.endereco ?? {
          logradouro: "",
          numero: "",
          complemento: "",
          cep: "",
          bairro: "",
          regiao: "",
          tipo: "residencial",
        },
        contato: trimmedContact
          ? {
            nome_responsavel: responsibleData?.contato?.nome_responsavel || trimmedName,
            contato: trimmedContact,
            tipo: responsibleData?.contato?.tipo || "residencial",
          }
          : null,
        ...(trimmedPassword ? { senha: trimmedPassword } : {}),
      });

      if (!response) return;

      setData("usuario", trimmedUser);
      setData("nome", trimmedName);
      setData("email", trimmedEmail);
      toast({ title: t("responsible_edit_title"), description: t("responsible_update_success"), variant: "successful" });
      window.location.reload();
    } finally {
      setLoad(false);
    }
  };

  return (
    <S.Container>
      <S.Card>
        <S.Title>{t("responsible_edit_title")}</S.Title>

        <S.Grid>
          <S.Field htmlFor="profile-responsible-username">
            {t("responsible_user")}
            <S.Input
              id="profile-responsible-username"
              value={usuario}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setUsuario(event.target.value)}
            />
          </S.Field>

          <S.Field htmlFor="profile-responsible-password">
            {t("responsible_password")}
            <S.PasswordWrap>
              <S.PasswordInput
                id="profile-responsible-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={senha}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setSenha(event.target.value)}
              />
              <S.ButtonEyes
                type="button"
                onClick={(event: MouseEvent<HTMLButtonElement>) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setShowPassword((current) => !current);
                }}
                aria-label={showPassword ? t("hide_password") : t("show_password")}
              >
                {showPassword ? <FaRegEyeSlash aria-hidden={true} /> : <FaRegEye aria-hidden={true} />}
              </S.ButtonEyes>
            </S.PasswordWrap>
          </S.Field>

          <S.Field htmlFor="profile-responsible-name">
            {t("responsible_name")}
            <S.Input
              id="profile-responsible-name"
              value={nome}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setNome(event.target.value)}
            />
          </S.Field>

          <S.Field htmlFor="profile-responsible-email">
            {t("email")}
            <S.Input
              id="profile-responsible-email"
              type="email"
              value={email}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
            />
          </S.Field>

          <S.Field htmlFor="profile-responsible-birth">
            {t("responsible_birth")}
            <S.Input
              id="profile-responsible-birth"
              type="date"
              value={dataNascimento}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setDataNascimento(event.target.value)}
            />
          </S.Field>

          <S.Field htmlFor="profile-responsible-contact">
            {t("responsible_contact")}
            <S.Input
              id="profile-responsible-contact"
              type="tel"
              autoComplete="tel"
              value={contato}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setContato(event.target.value)}
            />
          </S.Field>
        </S.Grid>

        <S.Footer>
          <S.Button type="button" onClick={() => void handleSave()}>
            {t("save")}
          </S.Button>
        </S.Footer>
      </S.Card>

      <PermissionsCard />
    </S.Container>
  );
}
