import { useCallback } from "react";
import { extractApiErrorMessage } from "@/data/constants";
import { useApi, useToast } from "@/data/hooks";
import { AchievementService, AvatarService, ProfileService } from "@/data/models";

function readText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readResponsibleProfile(data: unknown): ProfileService.IResponsibleProfile | null {
  if (!data || typeof data !== "object") return null;
  const record = data as { data?: unknown };
  const profile = record.data && typeof record.data === "object" ? record.data : data;
  if (!profile || typeof profile !== "object" || !("nome" in profile)) return null;

  const source = profile as Partial<ProfileService.IResponsibleProfile>;
  const address: Partial<ProfileService.IResponsibleAddress> = source.endereco ?? {};
  const contact: Partial<ProfileService.IResponsibleContact> = source.contato ?? {};

  return {
    id: Number(source.id) || 0,
    id_usuario: Number(source.id_usuario) || 0,
    usuario: readText(source.usuario),
    nome: readText(source.nome),
    email: readText(source.email),
    data_nascimento: readText(source.data_nascimento),
    cpf_cnpj: readText(source.cpf_cnpj),
    endereco: {
      logradouro: readText(address.logradouro),
      numero: readText(address.numero),
      complemento: readText(address.complemento),
      cep: readText(address.cep),
      bairro: readText(address.bairro),
      regiao: readText(address.regiao),
      tipo: readText(address.tipo) || "residencial",
    },
    contato: {
      nome_responsavel: readText(contact.nome_responsavel),
      contato: readText(contact.contato),
      tipo: readText(contact.tipo) || "residencial",
    },
  };
}

export function Profile() {
  const { api, get_error } = useApi();
  const { toast } = useToast();

  const getTeacherProfile = useCallback(async () => {
    try {
      const { data } = await api.get("teacher/getTeacherProfile");
      if (data) return data;
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getStudentByStudentId = useCallback(
    async (id_hierarquia: number) => {
      try {
        const { data } = await api.get(`student/getStudentByStudentId/${id_hierarquia}`);
        if (data) return data;
        return null;
      } catch (error) {
        console.log(get_error(error));
        return null;
      }
    },
    [api, get_error]
  );

  const getCoordinatorProfile = useCallback(async () => {
    try {
      const { data } = await api.get("coordinator/getCoordinatorProfile");
      if (data) return data;
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getAllAchievementsForHomeByUserId = useCallback(
    async (idUser: number): Promise<AchievementService.IAchievementsUserService | any> => {
      try {
        const { data } = await api.get(`achievements/getAllAchievementsForHomeByUserId/${idUser}`);
        return data ?? { conquistas: [], porcentagem_total: 0 };
      } catch (error) {
        console.log(get_error(error));
        return { conquistas: [], porcentagem_total: 0 };
      }
    },
    [api, get_error]
  );

  const getAllAvatars = useCallback(async () => {
    try {
      const { data } = await api.get("avatar/getAllAvatars");
      if (data.length > 0) return data;
      return [] as AvatarService.IAvatarService[];
    } catch (error) {
      console.log(get_error(error));
      return [] as AvatarService.IAvatarService[];
    }
  }, [api, get_error]);

  const updateAvatar = useCallback(
    async (idUser: number, idAvatar: number) => {
      try {
        const { data } = await api.patch(`user/updateAvatar?idUser=${idUser}&idAvatar=${idAvatar}`);
        if (data) return data;
        return false;
      } catch (error) {
        console.log(get_error(error));
        return false;
      }
    },
    [api, get_error]
  );

  const getResponsibleProfile = useCallback(async (): Promise<ProfileService.IResponsibleProfile | null> => {
    try {
      const { data } = await api.get("responsible/getResponsibleProfile");
      return readResponsibleProfile(data);
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const updateResponsibleProfile = useCallback(
    async (dataToSend: ProfileService.IResponsibleUpdatePayload) => {
      try {
        const { data } = await api.patch("responsible/updateResponsibleProfile", { data: dataToSend });

        if (data && typeof data === "object" && "success" in data && (data as { success?: boolean }).success === false) {
          const msg = extractApiErrorMessage(data) ?? "Não foi possível atualizar os dados.";
          toast({ title: "Perfil", description: msg, variant: "destructive" });
          return null;
        }

        return data ?? true;
      } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Perfil", description: errorMessage, variant: "destructive" });
        return null;
      }
    },
    [api, get_error, toast]
  );

  return {
    getTeacherProfile,
    getStudentByStudentId,
    getAllAchievementsForHomeByUserId,
    getCoordinatorProfile,
    updateAvatar,
    getAllAvatars,
    getResponsibleProfile,
    updateResponsibleProfile,
  };
}