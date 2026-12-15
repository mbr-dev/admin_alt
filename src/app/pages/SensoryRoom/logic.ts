import type {
  ISensoryEquipment,
  ISensoryFilters,
  ISensoryPatient,
  ISensoryProfessional,
  ISensoryProtocol,
  ISensoryScene,
  ISensorySceneDevice,
  ISensorySession,
  SensoryCategory,
  SensoryResult,
} from "@/data/models/sensory-room";

const POSITIVE_RESULTS = new Set<SensoryResult>(["goal", "partial"]);

export interface ISensoryWeekPoint {
  startIso: string;
  sessions: number;
  engagement: number | null;
  regulation: number | null;
}

export interface ISensoryPatientRow {
  id: string;
  name: string;
  areaIds: string[];
  sessions: number;
  firstEngagement: number | null;
  lastEngagement: number | null;
  delta: number;
  result: SensoryResult | null;
}

export interface ISensoryAreaRow {
  areaId: string;
  patients: number;
  sessions: number;
  engagement: number | null;
  regulation: number | null;
  evolution: number | null;
}

export interface ISensoryCount {
  id: string;
  count: number;
}

export interface ISensoryExportRow {
  patientName: string;
  professionalName: string;
  areaId: string;
  protocolName: string;
  dateIso: string;
  durationMin: number;
  engagement: number | null;
  result: SensoryResult | null;
}

export interface ISensoryPanelData {
  finishedCount: number;
  patientCount: number;
  averageDuration: number;
  interrupted: number;
  averageEngagement: number | null;
  stableRegulation: number | null;
  evolution: number | null;
  trendingUp: number;
  weeks: ISensoryWeekPoint[];
  patients: ISensoryPatientRow[];
  areas: ISensoryAreaRow[];
  topProtocols: ISensoryCount[];
  topScenes: ISensoryCount[];
  byProfessional: ISensoryCount[];
  overdue: { id: string; name: string }[];
  exportRows: ISensoryExportRow[];
  periodStartIso: string;
  periodEndIso: string;
}

export interface ISceneWarnings {
  flashing: boolean;
  aroma: boolean;
  volume: number;
}

export function addDays(base: Date, days: number) {
  const date = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  date.setDate(date.getDate() + days);
  return date;
}

export function toIso(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function localeFromLanguage(language: string) {
  if (language.startsWith("pt")) return "pt-BR";
  if (language.startsWith("es")) return "es";
  return "en";
}

export function formatIsoDate(iso: string, locale: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(locale);
}

export function formatDecimal(value: number | null, locale: string) {
  if (value === null) return null;
  return value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function formatPercent(value: number | null) {
  if (value === null) return null;
  return `${Math.round(value * 100)}%`;
}

export function protocolDuration(protocol: ISensoryProtocol) {
  return protocol.steps.reduce((sum, step) => sum + Number(step.minutes || 0), 0);
}

export function nextSequentialId(prefix: string, ids: string[]) {
  const max = ids.reduce((current, id) => {
    const value = Number(id.replace(/\D/g, ""));
    return Number.isFinite(value) ? Math.max(current, value) : current;
  }, 0);
  return `${prefix}${max + 1}`;
}

export function sceneWarnings(scene: ISensoryScene, equipment: ISensoryEquipment[]): ISceneWarnings {
  return scene.config.reduce<ISceneWarnings>((warnings, item) => {
    const device = equipment.find((entry) => entry.id === item.equipmentId);
    if (!device) return warnings;
    if (device.category === "light" && item.effect === "flashing") warnings.flashing = true;
    if (device.category === "aroma") warnings.aroma = true;
    if (device.category === "sound") warnings.volume = Math.max(warnings.volume, Number(item.intensity || 0));
    return warnings;
  }, { flashing: false, aroma: false, volume: 0 });
}

export function sceneColor(scene: ISensoryScene, equipment: ISensoryEquipment[]) {
  const preferred = scene.config.find((item) => {
    const device = equipment.find((entry) => entry.id === item.equipmentId);
    return !!item.color && device?.category === "light" && (item.equipmentId === "E1" || item.equipmentId === "E2");
  });
  const fallback = scene.config.find((item) => {
    const device = equipment.find((entry) => entry.id === item.equipmentId);
    return !!item.color && device?.category === "light";
  });
  return preferred?.color || fallback?.color || "#3B4256";
}

export function defaultDevice(equipmentId: string, category: SensoryCategory): ISensorySceneDevice {
  if (category === "light") return { equipmentId, intensity: 50, color: "#FFFFFF", effect: "steady" };
  if (category === "sound") return { equipmentId, intensity: 20, content: "" };
  if (category === "projection" || category === "aroma") return { equipmentId, content: "" };
  return { equipmentId };
}

export function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function average(values: number[]) {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function sessionIso(session: ISensorySession, today: Date) {
  return toIso(addDays(today, -session.daysAgo));
}

function between(iso: string, start: string, end: string) {
  return iso >= start && iso <= end;
}

function countBy(ids: string[]): ISensoryCount[] {
  const map = new Map<string, number>();
  ids.forEach((id) => map.set(id, (map.get(id) ?? 0) + 1));
  return [...map.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((left, right) => right.count - left.count);
}

export function buildSensoryPanel(input: {
  sessions: ISensorySession[];
  patients: ISensoryPatient[];
  professionals: ISensoryProfessional[];
  protocols: ISensoryProtocol[];
  filters: ISensoryFilters;
  today?: Date;
}): ISensoryPanelData {
  const today = input.today ?? startOfToday();
  const endIso = toIso(today);
  const startIso = toIso(addDays(today, -input.filters.period));
  const base = input.sessions.filter((session) => (
    (!input.filters.areaId || session.areaId === input.filters.areaId)
    && (!input.filters.professionalId || session.professionalId === input.filters.professionalId)
    && (!input.filters.patientId || session.patientId === input.filters.patientId)
  ));
  const finished = base.filter((session) => session.status === "finished" && between(sessionIso(session, today), startIso, endIso));
  const records = finished.flatMap((session) => session.records ?? []);
  const engagementValues = finished.flatMap((session) => (session.engagement === null ? [] : [session.engagement]));
  const withResult = finished.filter((session) => session.result);
  const stableCount = records.filter((record) => record.regulation === "stable").length;

  // O gráfico semanal cobre sempre as últimas 8 semanas. O seletor de período afeta os indicadores e as tabelas.
  const weeks: ISensoryWeekPoint[] = [];
  for (let week = 7; week >= 0; week -= 1) {
    const fromIso = toIso(addDays(today, -7 * (week + 1) + 1));
    const toWeekIso = toIso(addDays(today, -7 * week));
    const weekSessions = base.filter((session) => session.status === "finished" && between(sessionIso(session, today), fromIso, toWeekIso));
    const weekRecords = weekSessions.flatMap((session) => session.records ?? []);
    const weekEngagement = average(weekSessions.flatMap((session) => (session.engagement === null ? [] : [session.engagement])));
    weeks.push({
      startIso: fromIso,
      sessions: weekSessions.length,
      engagement: weekEngagement,
      regulation: weekRecords.length ? (weekRecords.filter((record) => record.regulation === "stable").length / weekRecords.length) * 100 : null,
    });
  }

  const patients = [...new Set(finished.map((session) => session.patientId))].map((patientId) => {
    const list = finished
      .filter((session) => session.patientId === patientId)
      .sort((left, right) => sessionIso(left, today).localeCompare(sessionIso(right, today)));
    const scored = list.filter((session) => session.engagement !== null);
    const firstEngagement = scored[0]?.engagement ?? null;
    const lastEngagement = scored[scored.length - 1]?.engagement ?? null;
    const last = list[list.length - 1];
    return {
      id: patientId,
      name: input.patients.find((patient) => patient.id === patientId)?.name ?? patientId,
      areaIds: [...new Set(list.map((session) => session.areaId))],
      sessions: list.length,
      firstEngagement,
      lastEngagement,
      delta: scored.length > 1 && firstEngagement !== null && lastEngagement !== null ? lastEngagement - firstEngagement : 0,
      result: last?.result ?? null,
    };
  }).sort((left, right) => right.sessions - left.sessions);

  const areas = [...new Set(finished.map((session) => session.areaId))].map((areaId) => {
    const list = finished.filter((session) => session.areaId === areaId);
    const areaRecords = list.flatMap((session) => session.records ?? []);
    const areaResults = list.filter((session) => session.result);
    return {
      areaId,
      patients: new Set(list.map((session) => session.patientId)).size,
      sessions: list.length,
      engagement: average(list.flatMap((session) => (session.engagement === null ? [] : [session.engagement]))),
      regulation: areaRecords.length ? areaRecords.filter((record) => record.regulation === "stable").length / areaRecords.length : null,
      evolution: areaResults.length ? areaResults.filter((session) => session.result && POSITIVE_RESULTS.has(session.result)).length / areaResults.length : null,
    };
  }).sort((left, right) => right.sessions - left.sessions);

  const overdueLimit = toIso(addDays(today, -15));
  const overdue = input.patients
    .filter((patient) => patient.active && (!input.filters.patientId || patient.id === input.filters.patientId))
    .filter((patient) => {
      const latest = input.sessions
        .filter((session) => session.patientId === patient.id && session.status === "finished")
        .map((session) => sessionIso(session, today))
        .sort()
        .pop();
      return !latest || latest < overdueLimit;
    })
    .map((patient) => ({ id: patient.id, name: patient.name }));

  const exportRows = [...finished]
    .sort((left, right) => sessionIso(right, today).localeCompare(sessionIso(left, today)))
    .map((session) => ({
      patientName: input.patients.find((patient) => patient.id === session.patientId)?.name ?? session.patientId,
      professionalName: input.professionals.find((professional) => professional.id === session.professionalId)?.name ?? session.professionalId,
      areaId: session.areaId,
      protocolName: input.protocols.find((protocol) => protocol.id === session.protocolId)?.name ?? "",
      dateIso: sessionIso(session, today),
      durationMin: session.durationMin,
      engagement: session.engagement,
      result: session.result,
    }));

  return {
    finishedCount: finished.length,
    patientCount: new Set(finished.map((session) => session.patientId)).size,
    averageDuration: finished.length ? Math.round(average(finished.map((session) => session.durationMin)) ?? 0) : 0,
    interrupted: finished.filter((session) => session.protocolId && session.interrupted).length,
    averageEngagement: average(engagementValues),
    stableRegulation: records.length ? stableCount / records.length : null,
    evolution: withResult.length ? withResult.filter((session) => session.result && POSITIVE_RESULTS.has(session.result)).length / withResult.length : null,
    trendingUp: patients.filter((patient) => patient.delta > 0).length,
    weeks,
    patients,
    areas,
    topProtocols: countBy(finished.flatMap((session) => (session.protocolId ? [session.protocolId] : []))),
    topScenes: countBy(records.map((record) => record.sceneId)),
    byProfessional: countBy(finished.map((session) => session.professionalId)),
    overdue,
    exportRows,
    periodStartIso: startIso,
    periodEndIso: endIso,
  };
}

export function findProfessional(professionals: ISensoryProfessional[], id: string) {
  return professionals.find((professional) => professional.id === id);
}
