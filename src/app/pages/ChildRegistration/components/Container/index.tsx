import * as S from "./styles";
import { FormChild } from "../FormChild";
import { getCachedResponsibleFreeSlots } from "@/data/services/Home";
import { Home } from "@/data/services";
import { UserRole } from "@/data/constants/user-roles";
import { useStorage } from "@/data/hooks";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";

export function Container() {
  const { t } = useTranslation("childRegistration");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { getData } = useStorage();
  const { getResponsibleDatasForHomeALTClinic } = Home();
  const hierarchy = Number(getData("hierarquia"));
  const isResponsible = hierarchy === UserRole.RESPONSIBLE;
  const patientUserId = Number(searchParams.get("id"));
  const patientUsername = searchParams.get("usuario") ?? "";
  const isEdit = Number.isFinite(patientUserId) && patientUserId > 0;
  const [freeSlots, setFreeSlots] = useState<number | null>(getCachedResponsibleFreeSlots());
  const [checkedSlots, setCheckedSlots] = useState(!isResponsible || freeSlots != null);

  useEffect(() => {
    if (!isResponsible || freeSlots != null) return;

    let active = true;
    void getResponsibleDatasForHomeALTClinic().then((data) => {
      if (!active) return;
      setFreeSlots(data?.vagas_livres ?? null);
      setCheckedSlots(true);
    });

    return () => {
      active = false;
    };
  }, [freeSlots, isResponsible]);

  if (!isResponsible && hierarchy !== UserRole.SECRETARY) {
    return <Navigate to="/home" replace />;
  }

  if (isResponsible && !isEdit && !checkedSlots) {
    return <S.Skeleton aria-busy="true" aria-label={t("page_title")} />;
  }

  if (isResponsible && !isEdit && freeSlots === 0) {
    return (
      <S.Blocked>
        <S.Card>
          <S.Title>{t("no_slots_title")}</S.Title>
          <S.Description>{t("no_slots_description")}</S.Description>
          <S.Button type="button" onClick={() => navigate("/home")}>
            {t("button_back")}
          </S.Button>
        </S.Card>
      </S.Blocked>
    );
  }

  return (
    <FormChild
      patientUserId={isEdit ? patientUserId : 0}
      patientUsername={patientUsername}
    />
  );
}
