import * as S from "./styles";
import { Animations, BlockAccessModal, CreateNotificationModal, FormStudent, ModalShow } from "..";
import { useStudents } from "../../hook";
import { StudentService } from "@/data/models";
import { ChangeEvent, KeyboardEvent, useCallback, useState } from "react";
import { FaBan, FaBell, FaChartSimple, FaEnvelope, FaMagnifyingGlass, FaPenToSquare, FaUnlock } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { FloatingAddButton, Pagination } from "@/components/template";
import { encryptJS } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { useStorage, useToast } from "@/data/hooks";
import { Student } from "@/data/services";
import { UserRole } from "@/data/constants/user-roles";

/** Primeira letra do nome + primeira letra do segundo termo (ex.: João Santos → JS; Maria Castro Alves → MC). */
function getStudentInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0];
  if (parts.length === 1) return `${first}`.toUpperCase();
  return `${first}${parts[1][0]}`.toUpperCase();
}

function getStudentAgeYears(birthDate: string | null | undefined): number | null {
  if (!birthDate) return null;
  const [ys, ms, ds] = birthDate.split("T")[0].split("-");
  const year = Number(ys);
  const month = Number(ms);
  const day = Number(ds);
  if (!year || !month || !day) return null;

  const today = new Date();
  let age = today.getFullYear() - year;
  if (today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

export function Container() {
  const { t } = useTranslation("students");
  const { toast } = useToast();
  const { getData } = useStorage();
  const navigate = useNavigate();
  const studentsContext = useStudents();
  const { resendResponsibleAccessEmail } = Student();
  const hierarchy = Number(getData("hierarquia"));
  const isSecretary = hierarchy === UserRole.SECRETARY;
  const canResendResponsibleEmail = hierarchy === UserRole.ADMIN || hierarchy === UserRole.SECRETARY || hierarchy === 6;
  const [resendingUserId, setResendingUserId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [studentToEdit, setStudentToEdit] = useState<StudentService.IStudent | null>(null);
  const [studentToBlock, setStudentToBlock] = useState<StudentService.IStudent | null>(null);
  const [studentToNotify, setStudentToNotify] = useState<StudentService.IStudent | null>(null);
  const [searchName, setSearchName] = useState<string>("");

  const handleSearch = () => {
    studentsContext.setFilterName(searchName);
    studentsContext.setCurrentPage(1);
  };

  const handleOpenForm = useCallback((student: StudentService.IStudent | null = null) => {
    setStudentToEdit(student);
    setShowForm(true);
  }, []);

  const handleCloseForm = () => {
    setStudentToEdit(null);
    setShowForm(false);
  };

  const handleResendEmail = async (student: StudentService.IStudent) => {
    if (resendingUserId !== null) return;

    setResendingUserId(student.id_usuario);
    const response = await resendResponsibleAccessEmail(student.id_usuario);
    setResendingUserId(null);

    if (!response) return;

    toast({
      title: t("toast_title"),
      description: t("toast_resend_email_success", { name: student.nome }),
      variant: "successful",
    });
  };

  const handleFormSuccess = async () => {
    await studentsContext.fetchData();
    setStudentToEdit(null);
    setShowForm(false);
  };

  return (
    <S.Container>
      {studentsContext.showData && <ModalShow />}
      {studentToBlock ? (
        <BlockAccessModal
          student={studentToBlock}
          onClose={() => setStudentToBlock(null)}
          onSuccess={async () => {
            setStudentToBlock(null);
            await studentsContext.fetchData();
          }}
        />
      ) : null}
      {studentToNotify ? (
        <CreateNotificationModal student={studentToNotify} onClose={() => setStudentToNotify(null)} />
      ) : null}
      <Animations />

      <S.Main>
        {showForm ? (
          <FormStudent studentToEdit={studentToEdit} onClose={handleCloseForm} onSuccess={handleFormSuccess} />
        ) : (
          <S.TableArea>
            <S.FilterBox>
              <S.FilterInput
                value={searchName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchName(e.target.value)}
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder={t("search_placeholder")}
                aria-label={t("search_placeholder")}
              />
              <S.SearchButton type="button" aria-label={t("search_aria")} onClick={handleSearch}>
                <FaMagnifyingGlass />
              </S.SearchButton>
            </S.FilterBox>

            {studentsContext.isTableLoading ? (
              <S.TableSkeleton>
                {Array.from({ length: 10 }).map((_, i) => (
                  <S.CardSkeleton key={i}>
                    <S.SkeletonAvatar />
                    <S.SkeletonLine />
                    <S.SkeletonLineShort />
                    <S.SkeletonLineShort />
                  </S.CardSkeleton>
                ))}
              </S.TableSkeleton>
            ) : studentsContext.students.length === 0 ? (
              <S.EmptyState>Nenhum aluno encontrado.</S.EmptyState>
            ) : (
              <>
                <S.CardsGrid>
                  {studentsContext.students.map((student) => {
                    const age = getStudentAgeYears(student.data_nascimento ?? student.nascimento);
                    const responsibleName = student.nome_responsavel?.trim();
                    return (
                      <S.StudentCard key={student.id}>
                        <S.StatusBadge tabIndex={0} aria-label={student.status === 1 ? t("status_active") : t("status_inactive")}>
                          <S.StatusDot $active={student.status === 1} />
                          <S.StatusTooltip>{student.status === 1 ? t("status_active") : t("status_inactive")}</S.StatusTooltip>
                        </S.StatusBadge>
                        <S.InitialsCircle aria-hidden>{getStudentInitials(student.nome)}</S.InitialsCircle>
                        <S.CardName>{student.nome}</S.CardName>
                        {responsibleName ? (
                          <S.CardResponsible title={responsibleName}>
                            {t("responsible", { name: responsibleName })}
                          </S.CardResponsible>
                        ) : null}
                        <S.CardAge>
                          {age !== null ? `${age} ${t("years")}` : t("age_not_informed")}
                        </S.CardAge>
                        <S.CardSessions>{t("total_sessions", { count: 0 })}</S.CardSessions>
                        <S.CardActions>
                          <S.CardActionButton
                            type="button"
                            aria-label={t("edit_info_aria", { name: student.nome })}
                            onClick={() => handleOpenForm(student)}
                          >
                            <FaPenToSquare aria-hidden />
                            {t("edit_info")}
                          </S.CardActionButton>
                          {isSecretary ? (
                            <S.ActionTooltipWrap>
                              <S.CardActionButton
                                type="button"
                                aria-label={t(student.status === 0 ? "enable_access_button_aria" : "block_access_button_aria", { name: student.nome })}
                                aria-describedby={`access-hint-${student.id}`}
                                onClick={() => setStudentToBlock(student)}
                              >
                                {student.status === 0 ? <FaUnlock aria-hidden /> : <FaBan aria-hidden />}
                                {t(student.status === 0 ? "enable_access_button" : "block_access_button")}
                              </S.CardActionButton>
                              <S.ActionTooltip id={`access-hint-${student.id}`}>
                                {t(student.status === 0 ? "enable_access_button_hint" : "block_access_button_hint")}
                              </S.ActionTooltip>
                            </S.ActionTooltipWrap>
                          ) : null}
                          {canResendResponsibleEmail ? (
                            <S.ActionTooltipWrap>
                              <S.CardActionButton
                                type="button"
                                disabled={resendingUserId === student.id_usuario}
                                aria-label={t("resend_email_button_aria", { name: student.nome })}
                                aria-describedby={`resend-email-hint-${student.id}`}
                                onClick={() => handleResendEmail(student)}
                              >
                                <FaEnvelope aria-hidden />
                                {resendingUserId === student.id_usuario ? t("resend_email_sending") : t("resend_email_button")}
                              </S.CardActionButton>
                              <S.ActionTooltip id={`resend-email-hint-${student.id}`}>
                                {t("resend_email_button_hint")}
                              </S.ActionTooltip>
                            </S.ActionTooltipWrap>
                          ) : null}
                          <S.ActionTooltipWrap>
                            <S.CardActionButton
                              type="button"
                              aria-label={t("create_notification_aria", { name: student.nome })}
                              aria-describedby={`create-notification-hint-${student.id}`}
                              onClick={() => setStudentToNotify(student)}
                            >
                              <FaBell aria-hidden />
                              {t("create_notification")}
                            </S.CardActionButton>
                            <S.ActionTooltip id={`create-notification-hint-${student.id}`}>
                              {t("create_notification_hint")}
                            </S.ActionTooltip>
                          </S.ActionTooltipWrap>
                          <S.ActionTooltipWrap>
                            <S.CardActionButton
                              type="button"
                              aria-label={t("view_report_aria", { name: student.nome })}
                              aria-describedby={`view-report-hint-${student.id}`}
                              onClick={() =>
                                navigate(`/report-student?id=${encodeURIComponent(encryptJS(String(student.id_usuario)))}`)
                              }
                            >
                              <FaChartSimple aria-hidden />
                              {t("view_report")}
                            </S.CardActionButton>
                            <S.ActionTooltip id={`view-report-hint-${student.id}`}>
                              {t("view_report_hint")}
                            </S.ActionTooltip>
                          </S.ActionTooltipWrap>
                        </S.CardActions>
                      </S.StudentCard>
                    );
                  })}
                </S.CardsGrid>

                {studentsContext.totalOfPages > 1 && (
                  <S.PaginationWrap>
                    <Pagination
                      numberOfPageButton={studentsContext.totalOfPages}
                      currentPage={studentsContext.currentPage}
                      onChangePage={studentsContext.setCurrentPage}
                    />
                  </S.PaginationWrap>
                )}
              </>
            )}
          </S.TableArea>
        )}
      </S.Main>

      {!showForm && <FloatingAddButton onClick={() => handleOpenForm()} ariaLabel="Cadastrar aluno" />}
    </S.Container>
  );
}
