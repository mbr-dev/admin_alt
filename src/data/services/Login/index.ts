import { useCallback } from "react";
import { decodeToken } from "react-jwt";
import { useApi, useToast } from "@/data/hooks";
import { StudentService } from "@/data/models";

type IAuthPayload = { usuario: string; senha: string };

type ILoginResponsiblePayload = { codigo: string };

type IRecoverPasswordPayload = { email: string };

type IConfirmPasswordPayload = { email: string; codigo: string; senha: string };

function withDecodedToken(data: { access_token?: string } | null | undefined) {
  if (!data?.access_token) return {};

  const decoded = decodeToken(data.access_token);
  return { ...data, ...(decoded && typeof decoded === "object" ? decoded : {}) };
}

export function Login() {
  const { api, get_error } = useApi();
  const { toast } = useToast();

  const Auth = useCallback(async (dataToSend: IAuthPayload) => {
    try {
      const { data } = await api.post("authWebALT/login", dataToSend);
      return withDecodedToken(data);
    } catch (error) {
      console.log(get_error(error));
      toast({ title: "Login", description: get_error(error), variant: "destructive" });
    }
  }, [api, get_error, toast]);

  const loginResponsible = useCallback(async (dataToSend: ILoginResponsiblePayload) => {
    try {
      const { data } = await api.post("authWebALT/loginResponsible", dataToSend);
      return withDecodedToken(data);
    } catch (error) {
      console.log(get_error(error));
      toast({ title: "Login", description: get_error(error), variant: "destructive" });
    }
  }, [api, get_error, toast]);

  const recoverPassword = useCallback(async (dataToSend: IRecoverPasswordPayload) => {
    try {
      const { data } = await api.post("authWebALT/recoverPassword", { data: dataToSend });
      return data ?? true;
    } catch (error) {
      console.log(get_error(error));
      toast({ title: "Login", description: get_error(error), variant: "destructive" });
      return null;
    }
  }, [api, get_error, toast]);

  const confirmPassword = useCallback(async (dataToSend: IConfirmPasswordPayload) => {
    try {
      const { data } = await api.post("authWebALT/confirmPassword", { data: dataToSend });
      return data ?? true;
    } catch (error) {
      console.log(get_error(error));
      toast({ title: "Login", description: get_error(error), variant: "destructive" });
      return null;
    }
  }, [api, get_error, toast]);

  const getUserUnitAndIdByIdUser = useCallback(
    async (id: number): Promise<StudentService.IUserUnitAndId> => {
      try {
        const { data } = await api.get(`unitUser/getUserUnitAndIdByIdUser/${id}`);
        if (data) return data;
        return {} as StudentService.IUserUnitAndId;
      } catch (error) {
        console.log(get_error(error));
        return {} as StudentService.IUserUnitAndId;
      }
    },
    [api, get_error]
  );

  const getAllUnitByNetworkId = useCallback(
    async (id: number): Promise<StudentService.IUnitsAll[]> => {
      try {
        const { data } = await api.get(`unit/getAllUnitByNetworkId/${id}`);
        if (data) return data;
        return [];
      } catch (error) {
        console.log(get_error(error));
        return [];
      }
    },
    [api, get_error]
  );

  return { Auth, loginResponsible, recoverPassword, confirmPassword, getUserUnitAndIdByIdUser, getAllUnitByNetworkId };
}