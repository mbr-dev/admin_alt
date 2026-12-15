export type SensoryTab = "panel" | "protocols" | "scenes" | "equipment";

export type SensoryZoneId = "relax" | "immersive" | "tactile" | "focus" | "all";

export type SensoryCategory =
  | "light"
  | "sound"
  | "projection"
  | "aroma"
  | "tactile"
  | "movement"
  | "immersive"
  | "digital"
  | "control"
  | "other";

export type SensorySystem =
  | "visual"
  | "auditory"
  | "olfactory"
  | "tactile"
  | "vestibular"
  | "proprioceptive"
  | "none";

export type SensoryGoal = "calm" | "alert" | "organize" | "explore";

export type SensoryIntensity = "low" | "medium" | "high";

export type SensoryProfile = "avoids" | "seeks" | "little" | "overload";

export type SensoryEffect = "steady" | "pulsing" | "flashing";

export type SensoryAreaId =
  | "is"
  | "to"
  | "fono"
  | "psicoped"
  | "ped"
  | "aba"
  | "fisio"
  | "psico"
  | "musico"
  | "arte"
  | "neuropsi"
  | "neuroped"
  | "psiq"
  | "edfis";

export type SensoryResult = "goal" | "partial" | "stagnation" | "regression";

export type SensoryRegulation = "stable" | "mild" | "crisis";

export type SensoryPeriod = 30 | 60 | 90;

export interface ISensoryEquipment {
  id: string;
  name: string;
  zoneId: SensoryZoneId;
  category: SensoryCategory;
  system: SensorySystem;
  active: boolean;
}

export interface ISensorySceneDevice {
  equipmentId: string;
  intensity?: number;
  color?: string;
  effect?: SensoryEffect;
  content?: string;
}

export interface ISensoryScene {
  id: string;
  name: string;
  goal: SensoryGoal;
  intensity: SensoryIntensity;
  description: string;
  profiles: SensoryProfile[];
  config: ISensorySceneDevice[];
  active: boolean;
}

export interface ISensoryProtocolStep {
  name: string;
  minutes: number;
  sceneId: string;
  instruction: string;
}

export interface ISensoryProtocol {
  id: string;
  name: string;
  version: number;
  areaId: SensoryAreaId;
  objective: string;
  indicated: string;
  contraindication: string;
  observe: string;
  steps: ISensoryProtocolStep[];
  active: boolean;
}

export interface ISensoryProfessional {
  id: string;
  name: string;
  areaId: SensoryAreaId;
}

export interface ISensoryPatient {
  id: string;
  name: string;
  active: boolean;
}

export interface ISensorySessionRecord {
  sceneId: string;
  regulation: SensoryRegulation;
}

export interface ISensorySession {
  id: string;
  patientId: string;
  professionalId: string;
  areaId: SensoryAreaId;
  protocolId: string | null;
  protocolVersion: number | null;
  daysAgo: number;
  status: "finished" | "open";
  durationMin: number;
  interrupted: boolean;
  engagement: number | null;
  result: SensoryResult | null;
  records: ISensorySessionRecord[] | null;
}

export interface ISensoryEquipmentDraft {
  name: string;
  zoneId: SensoryZoneId;
  category: SensoryCategory;
  system: SensorySystem;
}

export interface ISensoryFilters {
  period: SensoryPeriod;
  areaId: string;
  professionalId: string;
  patientId: string;
  sceneProfile: string;
}
