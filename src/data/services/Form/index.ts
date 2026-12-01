import { useCallback } from "react";
import { extractApiErrorMessage } from "@/data/constants";
import { useApi, useToast } from "@/data/hooks";
import { FormService } from "@/data/models";

export function Form() {
  const { api, get_error } = useApi();
  const { toast } = useToast();

  const getPerguntas = useCallback(
    async (id_usuario_paciente?: number): Promise<FormService.IGetInitialFormQuestionsResponse | null> => {
      try {
        const searchParams = new URLSearchParams();
        if (id_usuario_paciente != null) {
          searchParams.set("id_usuario_paciente", String(id_usuario_paciente));
        }

        const query = searchParams.toString();
        const url = query ? `initialForm/getQuestions?${query}` : "initialForm/getQuestions";
        const { data } = await api.get<FormService.IGetInitialFormQuestionsResponse | FormService.IInitialFormQuestion[]>(url);

        if (Array.isArray(data)) return { data };
        if (data && Array.isArray(data.data)) return data;
        return null;
      } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Formulário inicial", description: errorMessage, variant: "destructive" });
        return null;
      }
    },
    [api, get_error, toast]
  );

  const saveRespostas = useCallback(
    async (dataToSend: FormService.ISaveInitialFormAnswersPayload) => {
      try {
        const { data } = await api.post("initialForm/saveAnswers", dataToSend);

        if (data && typeof data === "object" && "success" in data && (data as { success?: boolean }).success === false) {
          const msg = extractApiErrorMessage(data) ?? "Não foi possível concluir o cadastro.";
          toast({ title: "Cadastro da criança", description: msg, variant: "destructive" });
          return null;
        }

        return data ?? {};
      } catch (error) {
        const errorMessage = get_error(error);
        console.log(errorMessage);
        toast({ title: "Cadastro da criança", description: errorMessage, variant: "destructive" });
        return null;
      }
    },
    [api, get_error, toast]
  );

  return { getPerguntas, saveRespostas };
}
