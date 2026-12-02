import * as IHC from "./profile-model";
import { Profile, SME } from "@/data/services";
import { useTranslation } from "react-i18next";
import { useMain, useStorage } from "@/data/hooks";
import { UserRole } from "@/data/constants/user-roles";
import { useState, createContext, useEffect } from "react";
import { ProfileService, AchievementService, AvatarService, SmeService } from "@/data/models";

export const ProfileContext = createContext({} as IHC.IProfileContext);

export function ProfileContextProvider({ children }: IHC.IProfileContextProvider) {
  const mainContext = useMain();
  const { setData, getData } = useStorage();
  const { t } = useTranslation("profile");
  const { getStudentByStudentId, getTeacherProfile, getCoordinatorProfile, getResponsibleProfile, getAllAchievementsForHomeByUserId, getAllAvatars, updateAvatar } = Profile();
  const { getSecretaryProfile } = SME();

  const [userData, setUserData] = useState<null | ProfileService.IProfileService | ProfileService.IResponsibleProfile | SmeService.ISecretaryProfile>(null);
  const [allAvatars, setAllAvatars] = useState<AvatarService.IAvatarService[]>([]);
  const [showAvatars, setShowAvatars] = useState<boolean>(false);
  const [tempAvatar, setTempAvatar] = useState<number>(0);
  const [tempLink, setTempLink] = useState<string>("");
  const [dropDown, setDropDown] = useState<number | null>(null);
  const [achievements, setAchievements] = useState<AchievementService.IAchievementsUserService | null>(null);
  //Cor do gráfico de pizza
  const COLORS = ["#01D34E", "#EC5691"];
  //Data para o gráfico de pizza
  const data = [
    { name: t("done"), value: achievements?.total_feito ?? 0 },
    { name: t("left"), value: achievements && (achievements?.total_conquistas - achievements?.total_feito) },
  ];
  //Função que busca os dados do perfil e da conquista do usuário
  const fetchData = async () => {
    try {
      mainContext.setLoad(true);

      const hierarchy = Number(getData("hierarquia"));
      const response = hierarchy === UserRole.STUDENT
        ? await getStudentByStudentId(Number(getData("id_hierarquia")))
        : hierarchy === UserRole.TEACHER
          ? await getTeacherProfile()
          : hierarchy === UserRole.SECRETARY
            ? await getSecretaryProfile()
            : hierarchy === UserRole.RESPONSIBLE
              ? (await getResponsibleProfile()) ?? {
                id: Number(getData("id")) || 0,
                id_usuario: Number(getData("id")) || 0,
                usuario: String(getData("usuario") ?? ""),
                nome: String(getData("nome") ?? ""),
                email: String(getData("email") ?? ""),
                data_nascimento: "",
                cpf_cnpj: "",
                endereco: {
                  logradouro: "",
                  numero: "",
                  complemento: "",
                  cep: "",
                  bairro: "",
                  regiao: "",
                  tipo: "residencial",
                },
                contato: {
                  nome_responsavel: "",
                  contato: "",
                  tipo: "residencial",
                },
              }
              : await getCoordinatorProfile();

      const responseAvatar = await getAllAvatars();
      //Busca as conquista do professor e do aluno
      const responseAchievement = Number(getData("hierarquia")) === UserRole.STUDENT && await getAllAchievementsForHomeByUserId(Number(getData("id")));

      if (response) {
        setUserData(response);
        if (Number(getData("hierarquia")) === UserRole.STUDENT) {
          setAchievements(responseAchievement);
        }
        setAllAvatars(responseAvatar);
        setTempAvatar("id_avatar" in response ? response.id_avatar : 0);
      }

      mainContext.setLoad(false);
    } finally {
      mainContext.setLoad(false);
    }
  }
  //Função que seleciona o avatar
  const handleGetAvatar = (id: number, link: string) => {
    setTempAvatar(id);
    setTempLink(link);
  }
  //Função responsavel pelo dropdown
  const handleDropdown = (id: number) => {
    if (userData && "unidades" in userData && userData.unidades.length < 1) return;
    setDropDown((prev) => prev === id ? null : id);
  }
  //Função que salva a edição do avatar
  const handleSaveAvatar = async () => {
    try {
      mainContext.setLoad(true);
      setShowAvatars(false);

      const response = await updateAvatar(Number(getData("id")), tempAvatar);
      if (response) {
        setData("avatar", tempLink);
        window.location.reload();
      }

      mainContext.setLoad(false);
    } finally {
      mainContext.setLoad(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ProfileContext.Provider value={{ userData, dropDown, achievements, tempAvatar, setShowAvatars, showAvatars, allAvatars, handleGetAvatar, handleSaveAvatar, handleDropdown, COLORS, data }}>
      {children}
    </ProfileContext.Provider>
  );
}