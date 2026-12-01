import { useApi, useToast } from "@/data/hooks";

export type TUsernameCheck = "available" | "taken" | "invalid";

function readUsernameCheck(data: unknown): Exclude<TUsernameCheck, "invalid"> {
  if (data == null) return "available";
  if (typeof data === "boolean") return data ? "taken" : "available";
  if (typeof data === "string") return data.trim() ? "taken" : "available";
  if (Array.isArray(data)) return data.length > 0 ? "taken" : "available";

  if (typeof data === "object") {
    const record = data as Record<string, unknown>;
    if ("valido" in record) return record.valido === true ? "available" : "taken";
    if ("valid" in record) return record.valid === true ? "available" : "taken";
    return Object.keys(record).length > 0 ? "taken" : "available";
  }

  return data ? "taken" : "available";
}

export function User() {
  const { api, get_error } = useApi();
  const { toast } = useToast();

  const verifyUser = async (userName: string): Promise<boolean | null> => {
    try {
      const { data } = await api.get(`user/verifyUser?user=${encodeURIComponent(userName)}`);

      if (!data) return false;
      if (Array.isArray(data)) return data.length > 0;
      if (typeof data === "object") return Object.keys(data).length > 0;
      if (typeof data === "string") return data.trim() !== "";

      return Boolean(data);
    } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Usuário", description: errorMessage, variant: "destructive" });
        return null;
    }
  };

  const checkUsername = async (userName: string): Promise<TUsernameCheck> => {
    try {
      const { data } = await api.get(`user/verifyUser?user=${encodeURIComponent(userName)}`);
      return readUsernameCheck(data);
    } catch (error) {
      const errorMessage = get_error(error);
      console.log(errorMessage);
      toast({ title: "Usuário", description: errorMessage, variant: "destructive" });
      return "invalid";
    }
  };

  return { verifyUser, checkUsername };
}
