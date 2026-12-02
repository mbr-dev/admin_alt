import { useCallback } from "react";
import { useApi } from "@/data/hooks";
import { HomeService } from "@/data/models";

let responsibleFreeSlots: number | null = null;

export function getCachedResponsibleFreeSlots() {
  return responsibleFreeSlots;
}

export function rememberResponsibleFreeSlots(value: number) {
  responsibleFreeSlots = Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;
}

function normalizeResponsibleHomeData(
  data: HomeService.IGetResponsibleDatasForHomeALTClinic
): HomeService.IGetResponsibleDatasForHomeALTClinic {
  const slots = Number(data.vagas_livres);
  const normalized = {
    ...data,
    vagas_livres: Number.isFinite(slots) ? Math.max(0, Math.trunc(slots)) : 0,
  };
  rememberResponsibleFreeSlots(normalized.vagas_livres);
  return normalized;
}

export function Home() {
  const { api, get_error } = useApi();

  const getStudentDatasForHomeALT = useCallback(async () => {
    try {
      const { data } = await api.get("home/getStudentDatasForHomeALT");
      if (data) return data;
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getTeacherDatasForHomeALTClinic = useCallback(async () => {
    try {
      const { data } = await api.get("home/getTeacherDatasForHomeALTClinic");
      if (data) return data;
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getSecretaryDatasForHomeALTClinic = useCallback(async (): Promise<HomeService.ISecretaryHomeClinicData | null> => {
    try {
      const { data } = await api.get("home/getSecretaryDatasForHomeALTClinic");
      return HomeService.unwrapSecretaryHomeClinicData(data);
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getResponsibleDatasForHomeALTClinic = useCallback(async (): Promise<HomeService.IGetResponsibleDatasForHomeALTClinic | null> => {
    try {
      const { data } = await api.get<HomeService.IGetResponsibleDatasForHomeALTClinicResponse>("home/getResponsibleDatasForHomeALTClinic");
      if (data?.data) return normalizeResponsibleHomeData(data.data);
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  const getCoordinatorDatasForHomeALTClinc = useCallback(async () => {
    try {
      const { data } = await api.get("home/getCoordinatorDatasForHomeALTClinc");
      if (data) return data;
      return null;
    } catch (error) {
      console.log(get_error(error));
      return null;
    }
  }, [api, get_error]);

  return {
    getStudentDatasForHomeALT,
    getTeacherDatasForHomeALTClinic,
    getSecretaryDatasForHomeALTClinic,
    getResponsibleDatasForHomeALTClinic,
    getCoordinatorDatasForHomeALTClinc,
  };
}
