import { ResetPasswordModal } from "../ResetPasswordModal";
import { useStorage } from "@/data/hooks";

export function ResetPasswordGate() {
  const { removeData } = useStorage();

  const handleSuccess = () => {
    removeData("must_reset_password");
    window.location.replace("/");
  };

  return <ResetPasswordModal onSuccess={handleSuccess} />;
}
