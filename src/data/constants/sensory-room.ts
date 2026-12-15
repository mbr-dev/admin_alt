import type {
  ISensoryEquipment,
  ISensoryPatient,
  ISensoryProfessional,
  ISensoryProtocol,
  ISensoryScene,
  ISensorySession,
  ISensorySessionRecord,
  SensoryAreaId,
  SensoryCategory,
  SensoryEffect,
  SensoryGoal,
  SensoryIntensity,
  SensoryPeriod,
  SensoryProfile,
  SensoryResult,
  SensorySystem,
  SensoryZoneId,
} from "@/data/models/sensory-room";

export const SENSORY_PERIODS: SensoryPeriod[] = [30, 60, 90];
export const SENSORY_ZONES: SensoryZoneId[] = ["relax", "immersive", "tactile", "focus", "all"];
export const SENSORY_CATEGORIES: SensoryCategory[] = ["light", "sound", "projection", "aroma", "tactile", "movement", "immersive", "digital", "control", "other"];
export const SENSORY_SYSTEMS: SensorySystem[] = ["visual", "auditory", "tactile", "olfactory", "vestibular", "proprioceptive", "none"];
export const SENSORY_GOALS: SensoryGoal[] = ["calm", "alert", "organize", "explore"];
export const SENSORY_INTENSITIES: SensoryIntensity[] = ["low", "medium", "high"];
export const SENSORY_PROFILES: SensoryProfile[] = ["avoids", "seeks", "little", "overload"];
export const SENSORY_EFFECTS: SensoryEffect[] = ["steady", "pulsing", "flashing"];
export const SENSORY_AREAS: SensoryAreaId[] = ["is", "to", "fono", "psicoped", "ped", "aba", "fisio", "psico", "musico", "arte", "neuropsi", "neuroped", "psiq", "edfis"];

export const SENSORY_CATEGORY_ICON: Record<SensoryCategory, string> = {
  light: "💡",
  sound: "🔊",
  projection: "🎥",
  aroma: "🌿",
  tactile: "✋",
  movement: "🪢",
  immersive: "🥽",
  digital: "📱",
  control: "🎛",
  other: "🛋",
};

const active = true;

export const SENSORY_EQUIPMENT: ISensoryEquipment[] = [
  { id: "E1", name: "Iluminação de teto colorida", zoneId: "relax", category: "light", system: "visual", active },
  { id: "E2", name: "Painel de LED da parede", zoneId: "immersive", category: "light", system: "visual", active },
  { id: "E3", name: "Projetor imersivo", zoneId: "immersive", category: "projection", system: "visual", active },
  { id: "E4", name: "Caixa de som", zoneId: "relax", category: "sound", system: "auditory", active },
  { id: "E5", name: "Difusor de aroma", zoneId: "relax", category: "aroma", system: "olfactory", active },
  { id: "E6", name: "Painel sensorial tátil", zoneId: "tactile", category: "tactile", system: "tactile", active },
  { id: "E7", name: "Tubo de bolhas", zoneId: "relax", category: "light", system: "visual", active },
  { id: "E8", name: "Balanço suspenso", zoneId: "tactile", category: "movement", system: "vestibular", active },
  { id: "E9", name: "Fibra óptica luminosa", zoneId: "relax", category: "light", system: "visual", active },
  { id: "E10", name: "Pufe e colchão de relaxamento", zoneId: "relax", category: "other", system: "proprioceptive", active },
  { id: "E11", name: "Óculos de realidade virtual", zoneId: "immersive", category: "immersive", system: "visual", active },
  { id: "E12", name: "Piso interativo", zoneId: "tactile", category: "projection", system: "visual", active },
  { id: "E13", name: "Cobertor e colete com peso", zoneId: "tactile", category: "tactile", system: "proprioceptive", active },
  { id: "E14", name: "Tablet com App ALT", zoneId: "focus", category: "digital", system: "visual", active },
  { id: "E15", name: "Central de automação", zoneId: "all", category: "control", system: "none", active },
];

export const SENSORY_SCENES: ISensoryScene[] = [
  {
    id: "C1",
    name: "Fundo do mar suave",
    goal: "calm",
    intensity: "low",
    description: "Ambiente azul e lento para acolher e acalmar.",
    profiles: ["avoids", "overload"],
    active,
    config: [
      { equipmentId: "E1", intensity: 30, color: "#2D7FF9", effect: "steady" },
      { equipmentId: "E3", content: "Peixes nadando devagar" },
      { equipmentId: "E4", intensity: 15, content: "Som de ondas" },
      { equipmentId: "E7", intensity: 40 },
    ],
  },
  {
    id: "C2",
    name: "Floresta calma",
    goal: "calm",
    intensity: "low",
    description: "Verde suave, sons da natureza e aroma de capim-limão.",
    profiles: ["avoids"],
    active,
    config: [
      { equipmentId: "E1", intensity: 35, color: "#2FA35B", effect: "steady" },
      { equipmentId: "E3", content: "Folhas ao vento" },
      { equipmentId: "E4", intensity: 20, content: "Pássaros" },
      { equipmentId: "E5", content: "Capim-limão" },
    ],
  },
  {
    id: "C3",
    name: "Céu estrelado",
    goal: "organize",
    intensity: "low",
    description: "Penumbra com estrelas e música suave para reorganizar.",
    profiles: ["overload", "avoids"],
    active,
    config: [
      { equipmentId: "E2", intensity: 15, color: "#1B2A6B", effect: "pulsing" },
      { equipmentId: "E3", content: "Estrelas" },
      { equipmentId: "E4", intensity: 10, content: "Música suave" },
      { equipmentId: "E9", intensity: 30 },
    ],
  },
  {
    id: "C4",
    name: "Exploração tátil",
    goal: "explore",
    intensity: "medium",
    description: "Luz clara para explorar texturas com calma.",
    profiles: ["seeks", "little"],
    active,
    config: [
      { equipmentId: "E1", intensity: 60, color: "#FFD9A0", effect: "steady" },
      { equipmentId: "E6" },
      { equipmentId: "E7", intensity: 50 },
      { equipmentId: "E13" },
    ],
  },
  {
    id: "C5",
    name: "Movimento e ritmo",
    goal: "alert",
    intensity: "medium",
    description: "Luz laranja, música ritmada e balanço liberado.",
    profiles: ["little", "seeks"],
    active,
    config: [
      { equipmentId: "E1", intensity: 70, color: "#F28C28", effect: "steady" },
      { equipmentId: "E3", content: "Formas em movimento" },
      { equipmentId: "E4", intensity: 45, content: "Música ritmada" },
      { equipmentId: "E8" },
    ],
  },
  {
    id: "C6",
    name: "Festa de luzes",
    goal: "alert",
    intensity: "high",
    description: "Estímulo visual intenso. Existe para demonstrar o alerta de restrição.",
    profiles: ["seeks"],
    active,
    config: [
      { equipmentId: "E2", intensity: 80, color: "#B44CE0", effect: "flashing" },
      { equipmentId: "E3", content: "Fogos coloridos" },
      { equipmentId: "E4", intensity: 55, content: "Música animada" },
    ],
  },
];

export const SENSORY_PROTOCOLS: ISensoryProtocol[] = [
  {
    id: "P1",
    name: "Regulação para hipersensibilidade auditiva",
    version: 1,
    areaId: "is",
    objective: "Reduzir a agitação e favorecer a autorregulação em crianças sensíveis a sons.",
    indicated: "Crianças que evitam sons e se desorganizam com barulho.",
    contraindication: "Não usar som acima de 30% de volume.",
    observe: "Tempo até se acalmar, aceitação de cada estímulo, sinais de desconforto (cobrir orelhas, se afastar).",
    active,
    steps: [
      { name: "Acolhimento", minutes: 5, sceneId: "C3", instruction: "Receber a criança, apresentar a sala e convidar a deitar no pufe." },
      { name: "Estimulação suave", minutes: 15, sceneId: "C1", instruction: "Observar a resposta ao som de ondas. Oferecer pressão profunda se buscar." },
      { name: "Volta à calma", minutes: 10, sceneId: "C3", instruction: "Reduzir estímulos, respiração guiada e antecipação visual do fim." },
    ],
  },
  {
    id: "P2",
    name: "Exploração tátil gradual",
    version: 1,
    areaId: "is",
    objective: "Ampliar a tolerância ao toque e a texturas de forma gradual.",
    indicated: "Crianças que evitam o toque ou certas texturas.",
    contraindication: "",
    observe: "Texturas aceitas e recusadas, tempo de contato, sinais de esquiva.",
    active,
    steps: [
      { name: "Acolhimento", minutes: 5, sceneId: "C1", instruction: "Acolher e combinar a sequência com apoio visual." },
      { name: "Exploração de texturas", minutes: 15, sceneId: "C4", instruction: "Do mais aceito ao menos aceito. A criança escolhe a ordem." },
      { name: "Fechamento", minutes: 5, sceneId: "C1", instruction: "Retomar a textura preferida e encerrar com elogio específico." },
    ],
  },
  {
    id: "P3",
    name: "Ativação e foco",
    version: 1,
    areaId: "is",
    objective: "Aumentar o nível de alerta e sustentar a atenção em uma tarefa.",
    indicated: "Crianças que reagem pouco aos estímulos ou têm dificuldade de manter a atenção.",
    contraindication: "",
    observe: "Nível de alerta após o movimento, tempo de atenção na tarefa do ALT.",
    active,
    steps: [
      { name: "Acolhimento", minutes: 5, sceneId: "C4", instruction: "Acolher e apresentar a sequência." },
      { name: "Ativação com movimento", minutes: 10, sceneId: "C5", instruction: "Balanço e música ritmada, observando o nível de alerta." },
      { name: "Atividade de foco no ALT", minutes: 10, sceneId: "C4", instruction: "Atividade do App ALT no tablet, com apoio visual." },
      { name: "Volta à calma", minutes: 5, sceneId: "C3", instruction: "Reduzir estímulos antes de sair da sala." },
    ],
  },
  {
    id: "P4",
    name: "Regulação após crise",
    version: 1,
    areaId: "is",
    objective: "Apoiar a reorganização após sobrecarga.",
    indicated: "Momentos de sobrecarga ou desorganização.",
    contraindication: "",
    observe: "Tempo até se regular, o que ajudou.",
    active,
    steps: [
      { name: "Redução de estímulos", minutes: 10, sceneId: "C3", instruction: "Penumbra, silêncio e presença calma do profissional." },
      { name: "Reorganização", minutes: 10, sceneId: "C1", instruction: "Oferecer o recurso de calma preferido da criança." },
    ],
  },
  {
    id: "P5",
    name: "Estimulação visual dinâmica",
    version: 1,
    areaId: "is",
    objective: "Oferecer estímulo visual intenso para crianças que buscam esse estímulo.",
    indicated: "Crianças que buscam estímulo visual intenso.",
    contraindication: "Epilepsia fotossensível.",
    observe: "Busca e regulação diante do estímulo intenso.",
    active,
    steps: [
      { name: "Acolhimento", minutes: 5, sceneId: "C3", instruction: "Acolher e antecipar o que vai acontecer." },
      { name: "Estimulação visual", minutes: 15, sceneId: "C6", instruction: "Estímulo intenso, com observação constante." },
      { name: "Volta à calma", minutes: 5, sceneId: "C1", instruction: "Reduzir estímulos." },
    ],
  },
];

export const SENSORY_PROFESSIONALS: ISensoryProfessional[] = [
  { id: "pr_is", name: "Rafael Lima", areaId: "is" },
  { id: "pr_to", name: "Juliana Costa", areaId: "to" },
  { id: "pr_fono", name: "Marina Alves", areaId: "fono" },
  { id: "pr_psicoped", name: "Patrícia Souza", areaId: "psicoped" },
  { id: "pr_ped", name: "Camila Rocha", areaId: "ped" },
  { id: "pr_aba", name: "Lucas Ferreira", areaId: "aba" },
  { id: "pr_fisio", name: "Bruno Martins", areaId: "fisio" },
  { id: "pr_psico", name: "Fernanda Dias", areaId: "psico" },
  { id: "pr_musico", name: "Thiago Ramos", areaId: "musico" },
  { id: "pr_arte", name: "Larissa Pinto", areaId: "arte" },
  { id: "pr_neuropsi", name: "Gabriela Nunes", areaId: "neuropsi" },
  { id: "pr_neuroped", name: "Dr. André Moreira", areaId: "neuroped" },
  { id: "pr_psiq", name: "Dra. Helena Castro", areaId: "psiq" },
  { id: "pr_edfis", name: "Diego Araújo", areaId: "edfis" },
];

export const SENSORY_PATIENTS: ISensoryPatient[] = [
  { id: "ana", name: "Ana Demonstração", active },
  { id: "bento", name: "Bento Demonstração", active },
  { id: "clara", name: "Clara Demonstração", active },
  { id: "davi", name: "Davi Demonstração", active },
  { id: "elisa", name: "Elisa Demonstração", active },
  { id: "felipe", name: "Felipe Demonstração", active },
];

const P1_SCENES = ["C3", "C1", "C3"];
const P2_SCENES = ["C1", "C4", "C1"];

function recordsOf(scenes: string[], pattern: string): ISensorySessionRecord[] {
  return scenes.map((sceneId, index) => ({
    sceneId,
    regulation: pattern[index] === "R" || pattern[index] === "I" ? "mild" : "stable",
  }));
}

function finished(input: {
  id: string;
  patientId: string;
  professionalId: string;
  areaId: SensoryAreaId;
  daysAgo: number;
  durationMin: number;
  engagement: number;
  result: SensoryResult;
  protocolId?: string;
  pattern?: string;
  scenes?: string[];
}): ISensorySession {
  return {
    id: input.id,
    patientId: input.patientId,
    professionalId: input.professionalId,
    areaId: input.areaId,
    protocolId: input.protocolId ?? null,
    protocolVersion: input.protocolId ? 1 : null,
    daysAgo: input.daysAgo,
    status: "finished",
    durationMin: input.durationMin,
    interrupted: input.pattern?.includes("I") ?? false,
    engagement: input.engagement,
    result: input.result,
    records: input.scenes && input.pattern ? recordsOf(input.scenes, input.pattern) : null,
  };
}

function openSession(input: {
  id: string;
  patientId: string;
  professionalId: string;
  areaId: SensoryAreaId;
  protocolId: string | null;
}): ISensorySession {
  return {
    ...input,
    protocolVersion: input.protocolId ? 1 : null,
    daysAgo: 0,
    status: "open",
    durationMin: 0,
    interrupted: false,
    engagement: null,
    result: null,
    records: null,
  };
}

export const SENSORY_SESSIONS: ISensorySession[] = [
  finished({ id: "s1", patientId: "ana", professionalId: "pr_is", areaId: "is", daysAgo: 45, durationMin: 30, engagement: 2, result: "partial", protocolId: "P1", pattern: "ARA", scenes: P1_SCENES }),
  finished({ id: "s2", patientId: "ana", professionalId: "pr_is", areaId: "is", daysAgo: 32, durationMin: 31, engagement: 3, result: "partial", protocolId: "P1", pattern: "ATA", scenes: P1_SCENES }),
  finished({ id: "s3", patientId: "ana", professionalId: "pr_is", areaId: "is", daysAgo: 19, durationMin: 32, engagement: 3, result: "partial", protocolId: "P1", pattern: "ATA", scenes: P1_SCENES }),
  finished({ id: "s4", patientId: "ana", professionalId: "pr_is", areaId: "is", daysAgo: 7, durationMin: 31, engagement: 4, result: "partial", protocolId: "P1", pattern: "AAA", scenes: P1_SCENES }),
  finished({ id: "s5", patientId: "ana", professionalId: "pr_musico", areaId: "musico", daysAgo: 12, durationMin: 30, engagement: 4, result: "partial" }),
  finished({ id: "s6", patientId: "ana", professionalId: "pr_neuroped", areaId: "neuroped", daysAgo: 20, durationMin: 40, engagement: 3, result: "partial" }),
  finished({ id: "s7", patientId: "bento", professionalId: "pr_psico", areaId: "psico", daysAgo: 5, durationMin: 35, engagement: 3, result: "partial" }),
  finished({ id: "s8", patientId: "bento", professionalId: "pr_neuropsi", areaId: "neuropsi", daysAgo: 16, durationMin: 40, engagement: 3, result: "goal" }),
  finished({ id: "s9", patientId: "bento", professionalId: "pr_arte", areaId: "arte", daysAgo: 9, durationMin: 25, engagement: 4, result: "partial" }),
  finished({ id: "s10", patientId: "clara", professionalId: "pr_aba", areaId: "aba", daysAgo: 4, durationMin: 28, engagement: 3, result: "partial" }),
  finished({ id: "s11", patientId: "clara", professionalId: "pr_psiq", areaId: "psiq", daysAgo: 25, durationMin: 40, engagement: 3, result: "partial" }),
  finished({ id: "s12", patientId: "clara", professionalId: "pr_edfis", areaId: "edfis", daysAgo: 11, durationMin: 35, engagement: 5, result: "goal" }),
  finished({ id: "s13", patientId: "davi", professionalId: "pr_to", areaId: "to", daysAgo: 6, durationMin: 26, engagement: 3, result: "partial", protocolId: "P2", pattern: "ATA", scenes: P2_SCENES }),
  finished({ id: "s14", patientId: "davi", professionalId: "pr_fisio", areaId: "fisio", daysAgo: 13, durationMin: 35, engagement: 4, result: "partial" }),
  finished({ id: "s15", patientId: "elisa", professionalId: "pr_fono", areaId: "fono", daysAgo: 3, durationMin: 32, engagement: 4, result: "goal" }),
  finished({ id: "s16", patientId: "felipe", professionalId: "pr_psicoped", areaId: "psicoped", daysAgo: 2, durationMin: 38, engagement: 4, result: "partial" }),
  finished({ id: "s17", patientId: "felipe", professionalId: "pr_ped", areaId: "ped", daysAgo: 8, durationMin: 40, engagement: 4, result: "goal" }),
  openSession({ id: "s18", patientId: "ana", professionalId: "pr_is", areaId: "is", protocolId: "P1" }),
  openSession({ id: "s19", patientId: "elisa", professionalId: "pr_fono", areaId: "fono", protocolId: null }),
];
