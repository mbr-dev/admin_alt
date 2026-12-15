import { Navigate } from "react-router";
import { Page } from "@/components/template";
import { UserRole } from "@/data/constants/user-roles";
import { useStorage } from "@/data/hooks";
import { Container } from "./components";

export function SensoryRoom() {
  const { getData } = useStorage();
  const hierarchy = Number(getData("hierarquia"));

  if (hierarchy !== UserRole.SECRETARY) {
    return <Navigate to="/home" replace />;
  }

  return (
    <Page>
      <Container />
    </Page>
  );
}
