import { Navigate } from "react-router";
import { UserRole } from "@/data/constants/user-roles";
import { useStorage } from "@/data/hooks";
import { FormChild } from "../FormChild";

export function Container() {
  const { getData } = useStorage();
  const hierarchy = Number(getData("hierarquia"));
  const canAccess = hierarchy === UserRole.SECRETARY || hierarchy === UserRole.RESPONSIBLE;

  if (!canAccess) {
    return <Navigate to="/home" replace />;
  }

  return <FormChild />;
}
