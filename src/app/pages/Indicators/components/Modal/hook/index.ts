import { Select, StudentService } from "@/data/models";
import { useStorage } from "@/data/hooks";
import { useCallback, useEffect, useRef, useState } from "react";
import { Home, Student } from "@/data/services";
import { UserRole } from "@/data/constants/user-roles";
import { useTranslation } from "react-i18next";
import { useIndicators } from "../../../hook";

export const useModal = () => {
  const { t } = useTranslation("indicators");
  const { getData } = useStorage();
  const indicatorsContext = useIndicators();
  const { getAllStudentsNetwork } = Student();
  const { getResponsibleDatasForHomeALTClinic } = Home();

  const [students, setStudents] = useState<Select.ISelect>({ list: [], selected: "" });
  const [loadLabel, setLoadLabel] = useState<boolean>(false);
  const getDataRef = useRef(getData);
  const getAllStudentsNetworkRef = useRef(getAllStudentsNetwork);
  const getResponsibleDatasRef = useRef(getResponsibleDatasForHomeALTClinic);
  const studentLabelRef = useRef(t("student"));

  useEffect(() => {
    getDataRef.current = getData;
    getAllStudentsNetworkRef.current = getAllStudentsNetwork;
    getResponsibleDatasRef.current = getResponsibleDatasForHomeALTClinic;
    studentLabelRef.current = t("student");
  }, [getData, getAllStudentsNetwork, getResponsibleDatasForHomeALTClinic, t]);
  //Função que busca os alunos pela rede
  const fetchData = useCallback(async () => {
    try {
      setLoadLabel(true);

      if (Number(getDataRef.current("hierarquia")) === UserRole.RESPONSIBLE) {
        const data = await getResponsibleDatasRef.current();
        const children = (data?.filhos_vinculados ?? []).filter((child) => Number(child.id_paciente) > 0);
        const formatResponse = children.map((child) => ({
          id: String(child.id_paciente),
          label: child.nome?.trim() || studentLabelRef.current,
        }));

        setStudents((prev) => ({ ...prev, list: formatResponse }));
        return;
      }

      const networkIdRaw = getDataRef.current("id_rede") || getDataRef.current("id_unidade_rede");
      const networkId = Number(networkIdRaw);

      if (Number.isNaN(networkId) || networkId <= 0) {
        setStudents((prev) => ({ ...prev, list: [] }));
        return;
      }

      const response = await getAllStudentsNetworkRef.current(networkId, 1, 9999);
      const studentList: StudentService.IStudent[] = Array.isArray(response) ? response : (response?.data ?? []);

      if(studentList.length > 0) {
        const formatResponse = studentList.map((item: StudentService.IStudent) => ({ id: item.id.toString(), label: item.nome }));
        setStudents((prev) => ({
          ...prev,
          list: formatResponse
        }));
      } else {
        setStudents((prev) => ({
          ...prev,
          list: []
        }));
      }
      
      setLoadLabel(false);
    } finally {
      setLoadLabel(false);
    }
  }, []);
  //Função que Seleciona a aluno
  const handleSelectStudent = (value: string) => {
    indicatorsContext.setStudentSelected(Number(value));
    setStudents((prev) => ({ ...prev, selected: value }));
  }
  //FUnção para confirmar a busca do relatório do aluno
  const handleConfirm = () => {
    if (students.selected === "") return;
    indicatorsContext.setShowReports(true);
  }

  useEffect(() => {
    if (!indicatorsContext.showModal) return;
    void fetchData();
  }, [indicatorsContext.showModal, fetchData]);

  return { handleConfirm, loadLabel, students, handleSelectStudent };
}