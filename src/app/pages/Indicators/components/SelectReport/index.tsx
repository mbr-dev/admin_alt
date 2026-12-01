import * as S from "./styles";
import { Animations, Modal } from "..";
import { Home } from "@/data/services";
import { useMain, useStorage, useToast } from "@/data/hooks";
import { UserRole } from "@/data/constants/user-roles";
import { useIndicators } from "../../hook";
import { useTranslation } from "react-i18next";

export const SelectReport = () => {
  const indicatorsContext = useIndicators();
  const { t } = useTranslation("indicators");
  const { getData } = useStorage();
  const { setLoad } = useMain();
  const { toast } = useToast();
  const { getResponsibleDatasForHomeALTClinic } = Home();

  const handleSelectType = async (type: number) => {
    if (Number(getData("hierarquia")) !== UserRole.RESPONSIBLE) {
      indicatorsContext.handleToggleModal(true, type);
      return;
    }

    try {
      setLoad(true);
      const data = await getResponsibleDatasForHomeALTClinic();
      const children = (data?.filhos_vinculados ?? []).filter((child) => Number(child.id_paciente) > 0);

      if (children.length === 1) {
        indicatorsContext.setStudentSelected(Number(children[0].id_paciente));
        indicatorsContext.setTypeSelected(type);
        indicatorsContext.setShowReports(true);
        return;
      }

      if (children.length > 1) {
        indicatorsContext.handleToggleModal(true, type);
        return;
      }

      toast({ title: t("title"), description: t("responsible_no_child"), variant: "destructive" });
    } finally {
      setLoad(false);
    }
  };

  return (
    <S.Container>
      <Modal />
      <Animations />

      <S.Main>
        <S.Titles>
          <h2>{t("title")}</h2>
          <p>{t("subTitle")}</p>
        </S.Titles>

        <S.ButtonBox>
          {indicatorsContext.BUTTONS && indicatorsContext.BUTTONS.map((item) => (
            <S.Buttons
              key={item.id}
              title={item.label}
              onClick={() => void handleSelectType(item.id)}
              style={{ background: `linear-gradient(to bottom, ${item.color[0]}, ${item.color[1]})` }}
            >
              <img src={item.icon} alt="" />
              <p>{item.label}</p>
            </S.Buttons>
          ))}
        </S.ButtonBox>
      </S.Main>
    </S.Container>
  )
}