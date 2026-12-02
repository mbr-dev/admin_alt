import { AuthRouter } from "./AuthRouter";
import { MainRouter } from "./MainRouter";
import { TokenAccess } from "@/app/pages";
import { ResetPasswordGate } from "@/app/pages/Login/components/ResetPasswordGate";
import { useStorage } from "@/data/hooks";
import { UserRole } from "@/data/constants/user-roles";
import { useLocation } from "react-router";

export function Router() {
  const { getData } = useStorage();
  const { pathname } = useLocation();

  if (pathname === "/auth") {
    return <TokenAccess />;
  }

  const token = getData("token");
  const normalizedToken = typeof token === "string" ? token.trim() : "";
  const isAuthenticated = normalizedToken !== "" && normalizedToken !== "undefined" && normalizedToken !== "null";
  const mustResetPassword = isAuthenticated
    && Number(getData("must_reset_password")) === 1
    && Number(getData("hierarquia")) === UserRole.RESPONSIBLE;

  if (mustResetPassword) return <ResetPasswordGate />;

  return isAuthenticated ? <MainRouter key={`main-${pathname}`} /> : <AuthRouter key={`auth-${pathname}`} />;
}