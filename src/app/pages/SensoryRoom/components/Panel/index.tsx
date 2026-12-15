import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { SENSORY_AREAS, SENSORY_PERIODS } from "@/data/constants/sensory-room";
import type { SensoryPeriod } from "@/data/models/sensory-room";
import type { SensoryRoomController } from "../../hook";
import { findProfessional, formatDecimal, formatIsoDate, formatPercent } from "../../logic";
import { BarChart, LineChart } from "../Charts";
import * as S from "../../styles";

interface PanelProps {
  room: SensoryRoomController;
  mode: "dashboard" | "report";
}

function dash(value: string | null, fallback: string) {
  return value ?? fallback;
}

export function Panel({ room, mode }: PanelProps) {
  const { t } = useTranslation("sensoryRoom");
  const { panel, filters, locale, professionals, protocols, scenes } = room;
  const isReport = mode === "report";
  const empty = t("dash");
  const engagement = (value: number | null) => dash(formatDecimal(value, locale), empty);
  const percent = (value: number | null) => dash(formatPercent(value), empty);
  const areaName = (areaId: string) => t(`area_${areaId}`);
  const protocolName = (id: string) => protocols.find((item) => item.id === id)?.name ?? id;
  const sceneName = (id: string) => scenes.find((item) => item.id === id)?.name ?? id;
  const professionalName = (id: string) => professionals.find((item) => item.id === id)?.name ?? id;
  const filterParts = [
    filters.areaId ? t("report_filter_area", { value: areaName(filters.areaId) }) : "",
    filters.professionalId ? t("report_filter_professional", { value: professionalName(filters.professionalId) }) : "",
    filters.patientId ? t("report_filter_patient", { value: room.patients.find((item) => item.id === filters.patientId)?.name ?? filters.patientId }) : "",
  ].filter(Boolean);

  return (
    <S.Stack>
      {isReport ? (
        <S.NoPrint>
          <S.Toolbar>
            <S.Button type="button" onClick={() => room.openTab("panel")}>{t("report_back")}</S.Button>
            <S.Spacer />
            <S.Button type="button" $variant="primary" onClick={room.printReport}>{t("report_download")}</S.Button>
          </S.Toolbar>
        </S.NoPrint>
      ) : (
        <S.Filters>
          <S.FilterLabel>
            {t("period_label")}
            <S.Select aria-label={t("period_label")} value={filters.period} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.setFilter("period", Number(event.target.value) as SensoryPeriod)}>
              {SENSORY_PERIODS.map((period) => <option key={period} value={period}>{t("period_option", { count: period })}</option>)}
            </S.Select>
          </S.FilterLabel>
          <S.Select aria-label={t("filter_area")} value={filters.areaId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.setFilter("areaId", event.target.value)}>
            <option value="">{t("filter_area")}: {t("filter_all")}</option>
            {SENSORY_AREAS.map((areaId) => <option key={areaId} value={areaId}>{areaName(areaId)}</option>)}
          </S.Select>
          <S.Select aria-label={t("filter_professional")} value={filters.professionalId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.setFilter("professionalId", event.target.value)}>
            <option value="">{t("filter_professional")}: {t("filter_all")}</option>
            {professionals.map((professional) => <option key={professional.id} value={professional.id}>{professional.name}</option>)}
          </S.Select>
          <S.Select aria-label={t("filter_patient")} value={filters.patientId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.setFilter("patientId", event.target.value)}>
            <option value="">{t("filter_patient")}: {t("filter_all")}</option>
            {room.patients.map((patient) => <option key={patient.id} value={patient.id}>{patient.name}</option>)}
          </S.Select>
          {filters.areaId || filters.professionalId || filters.patientId ? (
            <S.Button type="button" $size="sm" onClick={room.clearFilters}>{t("clear_filters")}</S.Button>
          ) : null}
        </S.Filters>
      )}

      {isReport ? (
        <S.Card>
          <S.ReportHeader>
            <div>
              <S.Muted>{t("report_kicker")}</S.Muted>
              <S.Title>{t("report_title")}</S.Title>
              <S.Subtitle>{t("subtitle")}</S.Subtitle>
            </div>
            <S.Spacer />
            <S.ReportMeta>
              {t("report_period", { start: formatIsoDate(panel.periodStartIso, locale), end: formatIsoDate(panel.periodEndIso, locale) })}
              <br />
              {filterParts.join(" · ") || t("report_filters_none")}
              <br />
              {t("report_generated", { date: formatIsoDate(panel.periodEndIso, locale) })}
            </S.ReportMeta>
          </S.ReportHeader>
        </S.Card>
      ) : null}

      <S.KpiGrid>
        <Kpi value={String(panel.finishedCount)} label={t("kpi_sessions")} />
        <Kpi value={String(panel.patientCount)} label={t("kpi_patients")} />
        <Kpi value={t("kpi_duration_value", { count: panel.averageDuration })} label={t("kpi_duration")} />
        <Kpi value={String(panel.interrupted)} label={t(isReport ? "kpi_interrupted_short" : "kpi_interrupted")} />
      </S.KpiGrid>
      <S.KpiGrid>
        <Kpi value={engagement(panel.averageEngagement)} label={t("kpi_engagement")} />
        <Kpi value={percent(panel.stableRegulation)} label={t("kpi_regulation")} />
        <Kpi value={percent(panel.evolution)} label={t("kpi_evolution")} />
        <Kpi value={t("kpi_trending_value", { up: panel.trendingUp, total: panel.patients.length })} label={t(isReport ? "kpi_trending_short" : "kpi_trending")} />
      </S.KpiGrid>

      {isReport ? <S.SectionTitle>{t("report_section_area")}</S.SectionTitle> : null}
      {isReport ? <AreaTable room={room} /> : null}

      {!isReport ? (
        <S.Split>
          <S.Card>
            <S.SectionTitle>{t("chart_sessions")}</S.SectionTitle>
            <BarChart points={panel.weeks.map((week) => ({ startIso: week.startIso, value: week.sessions }))} locale={locale} label={t("chart_sessions_aria")} />
          </S.Card>
          <S.Card>
            <S.SectionTitle>{t("attention_title")}</S.SectionTitle>
            {panel.overdue.length ? panel.overdue.map((patient) => (
              <S.Alert key={patient.id} $tone="warn">{t("attention_item", { name: patient.name })}</S.Alert>
            )) : <S.Muted>{t("attention_empty")}</S.Muted>}
          </S.Card>
        </S.Split>
      ) : null}

      {isReport ? (
        <>
          <S.SectionTitle>{t("report_section_patient")}</S.SectionTitle>
          <PatientTable room={room} titled={false} />
        </>
      ) : <S.SectionTitle>{t("evolution_title")}</S.SectionTitle>}
      <S.Split>
        <S.Card>
          <S.SectionTitle>{isReport ? t("report_section_engagement") : t("chart_engagement")}</S.SectionTitle>
          <LineChart
            points={panel.weeks.map((week) => ({ startIso: week.startIso, value: week.engagement }))}
            locale={locale}
            min={1}
            max={5}
            label={t("chart_engagement_aria")}
            empty={t("chart_empty")}
            format={(value) => formatDecimal(value, locale) ?? empty}
          />
        </S.Card>
        <S.Card>
          <S.SectionTitle>{isReport ? t("report_section_regulation") : t("chart_regulation")}</S.SectionTitle>
          <LineChart
            points={panel.weeks.map((week) => ({ startIso: week.startIso, value: week.regulation }))}
            locale={locale}
            min={0}
            max={100}
            label={t("chart_regulation_aria")}
            empty={t("chart_empty")}
            format={(value) => `${Math.round(value)}%`}
          />
        </S.Card>
      </S.Split>

      {!isReport ? <PatientTable room={room} titled /> : null}

      {!isReport ? (
        <S.Card>
          <S.SectionTitle>{t("results_title")}</S.SectionTitle>
          <AreaTable room={room} bare />
        </S.Card>
      ) : null}

      {!isReport ? <S.SectionTitle>{t("operation_title")}</S.SectionTitle> : null}
      <S.Split>
        <S.Card>
          <S.SectionTitle>{isReport ? t("report_section_protocols") : t("top_protocols")}</S.SectionTitle>
          <S.TableWrap>
            <S.Table>
              <thead>
                <tr>
                  <S.Th>{t("col_protocol")}</S.Th>
                  <S.Th>{t("col_sessions")}</S.Th>
                </tr>
              </thead>
              <tbody>
                {panel.topProtocols.length ? panel.topProtocols.map((item) => (
                  <S.Tr key={item.id}><S.Td>{protocolName(item.id)}</S.Td><S.Td>{item.count}</S.Td></S.Tr>
                )) : <S.Tr><S.Td colSpan={2}>{t("empty_protocols_period")}</S.Td></S.Tr>}
              </tbody>
            </S.Table>
          </S.TableWrap>
        </S.Card>
        {isReport ? (
          <S.Card>
            <S.SectionTitle>{t("report_section_professionals")}</S.SectionTitle>
            <ProfessionalTable room={room} />
          </S.Card>
        ) : (
          <S.Card>
            <S.SectionTitle>{t("top_scenes")}</S.SectionTitle>
            <S.TableWrap>
              <S.Table>
                <thead>
                  <tr>
                    <S.Th>{t("col_scene")}</S.Th>
                    <S.Th>{t("col_steps")}</S.Th>
                  </tr>
                </thead>
                <tbody>
                  {panel.topScenes.length ? panel.topScenes.map((item) => (
                    <S.Tr key={item.id}><S.Td>{sceneName(item.id)}</S.Td><S.Td>{item.count}</S.Td></S.Tr>
                  )) : <S.Tr><S.Td colSpan={2}>{t("empty_scenes_period")}</S.Td></S.Tr>}
                </tbody>
              </S.Table>
            </S.TableWrap>
          </S.Card>
        )}
      </S.Split>

      {!isReport ? (
        <S.Split>
          <S.Card>
            <S.SectionTitle>{t("by_professional")}</S.SectionTitle>
            <ProfessionalTable room={room} />
          </S.Card>
          <S.Card>
            <S.SectionTitle>{t("export_title")}</S.SectionTitle>
            <S.Muted>{t("export_hint")}</S.Muted>
            <S.Toolbar>
              <S.Button type="button" onClick={room.exportCsv}>{t("export_csv")}</S.Button>
              <S.Button type="button" $variant="pink" onClick={room.openReport}>{t("export_pdf")}</S.Button>
            </S.Toolbar>
          </S.Card>
        </S.Split>
      ) : <S.Muted>{t("report_lgpd")}</S.Muted>}
    </S.Stack>
  );
}

function Kpi({ value, label }: { value: string; label: string }) {
  return (
    <S.KpiCard>
      <S.KpiValue>{value}</S.KpiValue>
      <S.KpiLabel>{label}</S.KpiLabel>
    </S.KpiCard>
  );
}

function PatientTable({ room, titled }: { room: SensoryRoomController; titled: boolean }) {
  const { t } = useTranslation("sensoryRoom");
  const empty = t("dash");

  return (
    <S.Card>
      {titled ? <S.SectionTitle>{t("patients_evolution")}</S.SectionTitle> : null}
      <S.TableWrap>
        <S.Table>
          <thead>
            <tr>
              <S.Th>{t("col_patient")}</S.Th>
              <S.Th>{t("col_areas")}</S.Th>
              <S.Th>{t("col_sessions")}</S.Th>
              <S.Th>{t("col_engagement_span")}</S.Th>
              <S.Th>{t("col_trend")}</S.Th>
              <S.Th>{t("col_last_result")}</S.Th>
            </tr>
          </thead>
          <tbody>
            {room.panel.patients.length ? room.panel.patients.map((patient) => (
              <S.Tr key={patient.id}>
                <S.Td><S.Strong>{patient.name}</S.Strong></S.Td>
                <S.Td>{patient.areaIds.map((areaId) => t(`area_${areaId}`)).join(" · ")}</S.Td>
                <S.Td>{patient.sessions}</S.Td>
                <S.Td>{patient.firstEngagement === null ? empty : t("engagement_span", { first: patient.firstEngagement, last: patient.lastEngagement })}</S.Td>
                <S.Td>
                  {patient.sessions > 1 ? (
                    <S.Tag $tone={patient.delta > 0 ? "ok" : patient.delta < 0 ? "error" : "neutral"}>
                      {patient.delta > 0 ? t("trend_up", { value: patient.delta }) : patient.delta < 0 ? t("trend_down", { value: patient.delta }) : t("trend_flat")}
                    </S.Tag>
                  ) : t("trend_single")}
                </S.Td>
                <S.Td>{patient.result ? t(`result_${patient.result}`) : empty}</S.Td>
              </S.Tr>
            )) : <S.Tr><S.Td colSpan={6}>{t("empty_period")}</S.Td></S.Tr>}
          </tbody>
        </S.Table>
      </S.TableWrap>
    </S.Card>
  );
}

function AreaTable({ room, bare = false }: { room: SensoryRoomController; bare?: boolean }) {
  const { t } = useTranslation("sensoryRoom");
  const empty = t("dash");
  const table = (
    <S.TableWrap>
      <S.Table>
        <thead>
          <tr>
            <S.Th>{t("col_area")}</S.Th>
            <S.Th>{t("col_patients")}</S.Th>
            <S.Th>{t("col_sessions")}</S.Th>
            <S.Th>{t("col_engagement_avg")}</S.Th>
            <S.Th>{t("col_regulation")}</S.Th>
            <S.Th>{t("col_evolution")}</S.Th>
          </tr>
        </thead>
        <tbody>
          {room.panel.areas.length ? room.panel.areas.map((area) => (
            <S.Tr key={area.areaId}>
              <S.Td><S.Strong>{t(`area_${area.areaId}`)}</S.Strong></S.Td>
              <S.Td>{area.patients}</S.Td>
              <S.Td>{area.sessions}</S.Td>
              <S.Td>{dash(formatDecimal(area.engagement, room.locale), empty)}</S.Td>
              <S.Td>{dash(formatPercent(area.regulation), empty)}</S.Td>
              <S.Td>{dash(formatPercent(area.evolution), empty)}</S.Td>
            </S.Tr>
          )) : <S.Tr><S.Td colSpan={6}>{t("empty_area")}</S.Td></S.Tr>}
        </tbody>
      </S.Table>
    </S.TableWrap>
  );

  if (bare) return table;
  return <S.Card>{table}</S.Card>;
}

function ProfessionalTable({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");

  return (
    <S.TableWrap>
      <S.Table>
        <thead>
          <tr>
            <S.Th>{t("col_professional")}</S.Th>
            <S.Th>{t("col_area")}</S.Th>
            <S.Th>{t("col_sessions")}</S.Th>
          </tr>
        </thead>
        <tbody>
          {room.panel.byProfessional.length ? room.panel.byProfessional.map((item) => {
            const professional = findProfessional(room.professionals, item.id);
            return (
              <S.Tr key={item.id}>
                <S.Td>{professional?.name ?? item.id}</S.Td>
                <S.Td>{professional ? t(`area_${professional.areaId}`) : t("dash")}</S.Td>
                <S.Td>{item.count}</S.Td>
              </S.Tr>
            );
          }) : <S.Tr><S.Td colSpan={3}>{t("empty_professionals")}</S.Td></S.Tr>}
        </tbody>
      </S.Table>
    </S.TableWrap>
  );
}
