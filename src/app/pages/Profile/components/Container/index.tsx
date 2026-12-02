import * as S from "./styles";
import { useStorage } from "@/data/hooks";
import { UserRole } from "@/data/constants/user-roles";
import { Animations, Avatar, InfosCoordinator, InfosResponsible, InfosSecretary, InfosStudent, InfosTeacher, ModalEditAvatar } from "../";

export const Container = () => {
  const { getData } = useStorage();
  const hierarchy = Number(getData("hierarquia"));

  const infoByHierarchy = [
    null,
    null,
    <InfosCoordinator />,
    <InfosTeacher />,
    <InfosStudent />,
    <InfosSecretary />,
  ];
  const profileInfo = hierarchy === UserRole.RESPONSIBLE ? <InfosResponsible /> : infoByHierarchy[hierarchy];

  return (
    <S.Container>
      <Animations />
      <ModalEditAvatar />

      <S.Main>
        <Avatar />
        {profileInfo}
      </S.Main>
    </S.Container>
  )
}