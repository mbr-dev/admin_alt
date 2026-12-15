import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/data/hooks";
import {
  SENSORY_EQUIPMENT,
  SENSORY_PATIENTS,
  SENSORY_PROFESSIONALS,
  SENSORY_PROTOCOLS,
  SENSORY_SCENES,
  SENSORY_SESSIONS,
} from "@/data/constants/sensory-room";
import type {
  ISensoryEquipment,
  ISensoryEquipmentDraft,
  ISensoryFilters,
  ISensoryProtocol,
  ISensoryProtocolStep,
  ISensoryScene,
  ISensorySceneDevice,
  SensoryCategory,
  SensoryProfile,
  SensoryTab,
} from "@/data/models/sensory-room";
import {
  buildSensoryPanel,
  defaultDevice,
  downloadCsv,
  formatDecimal,
  formatIsoDate,
  localeFromLanguage,
  nextSequentialId,
  protocolDuration,
} from "../logic";

export type SensoryView =
  | { type: "tabs"; tab: SensoryTab }
  | { type: "scene"; draft: ISensoryScene; isNew: boolean }
  | { type: "protocol"; draft: ISensoryProtocol; isNew: boolean }
  | { type: "report" };

const INITIAL_FILTERS: ISensoryFilters = {
  period: 30,
  areaId: "",
  professionalId: "",
  patientId: "",
  sceneProfile: "",
};

const EMPTY_EQUIPMENT: ISensoryEquipmentDraft = {
  name: "",
  zoneId: "relax",
  category: "light",
  system: "visual",
};

function clone<T>(value: T): T {
  return structuredClone(value);
}

export function useSensoryRoom() {
  const { t, i18n } = useTranslation("sensoryRoom");
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [equipment, setEquipment] = useState<ISensoryEquipment[]>(() => clone(SENSORY_EQUIPMENT));
  const [scenes, setScenes] = useState<ISensoryScene[]>(() => clone(SENSORY_SCENES));
  const [protocols, setProtocols] = useState<ISensoryProtocol[]>(() => clone(SENSORY_PROTOCOLS));
  const [filters, setFilters] = useState<ISensoryFilters>(INITIAL_FILTERS);
  const [view, setView] = useState<SensoryView>({ type: "tabs", tab: "panel" });
  const [equipmentForm, setEquipmentForm] = useState<ISensoryEquipmentDraft | null>(null);
  const sessions = SENSORY_SESSIONS;
  const patients = SENSORY_PATIENTS;
  const professionals = SENSORY_PROFESSIONALS;
  const locale = localeFromLanguage(i18n.language);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const panel = useMemo(() => buildSensoryPanel({
    sessions,
    patients,
    professionals,
    protocols,
    filters,
  }), [filters, patients, professionals, protocols, sessions]);

  const notify = (description: string, variant: "successful" | "attention" = "successful") => {
    toast({ title: t("toast_title"), description, variant });
  };

  const openTab = (tab: SensoryTab) => setView({ type: "tabs", tab });

  const setFilter = <K extends keyof ISensoryFilters>(key: K, value: ISensoryFilters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => {
    setFilters((current) => ({ ...INITIAL_FILTERS, sceneProfile: current.sceneProfile }));
  };

  const toggleActive = (kind: "equipment" | "scenes" | "protocols", id: string) => {
    if (kind === "equipment") {
      setEquipment((current) => current.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    }
    if (kind === "scenes") {
      setScenes((current) => current.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    }
    if (kind === "protocols") {
      setProtocols((current) => current.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    }
    notify(t("toast_status"));
  };

  const duplicateScene = (id: string) => {
    const scene = scenes.find((item) => item.id === id);
    if (!scene) return;
    const copy = clone(scene);
    copy.id = nextSequentialId("C", scenes.map((item) => item.id));
    copy.name = `${scene.name} ${t("copy_suffix")}`;
    copy.active = true;
    setScenes((current) => [...current, copy]);
    notify(t("toast_scene_duplicated"));
  };

  const duplicateProtocol = (id: string) => {
    const protocol = protocols.find((item) => item.id === id);
    if (!protocol) return;
    const copy = clone(protocol);
    copy.id = nextSequentialId("P", protocols.map((item) => item.id));
    copy.name = `${protocol.name} ${t("copy_suffix")}`;
    copy.version = 1;
    copy.active = true;
    setProtocols((current) => [...current, copy]);
    notify(t("toast_protocol_duplicated"));
  };

  const firstSceneId = () => scenes.find((scene) => scene.active)?.id ?? scenes[0]?.id ?? "C1";

  const openNewScene = () => {
    setView({
      type: "scene",
      isNew: true,
      draft: {
        id: nextSequentialId("C", scenes.map((item) => item.id)),
        name: "",
        goal: "calm",
        intensity: "low",
        description: "",
        profiles: [],
        config: [],
        active: true,
      },
    });
  };

  const openScene = (id: string) => {
    const scene = scenes.find((item) => item.id === id);
    if (!scene) return;
    setView({ type: "scene", isNew: false, draft: clone(scene) });
  };

  const updateScene = (patch: Partial<ISensoryScene>) => {
    setView((current) => (current.type === "scene" ? { ...current, draft: { ...current.draft, ...patch } } : current));
  };

  const toggleSceneProfile = (profile: SensoryProfile) => {
    setView((current) => {
      if (current.type !== "scene") return current;
      const profiles = current.draft.profiles.includes(profile)
        ? current.draft.profiles.filter((item) => item !== profile)
        : [...current.draft.profiles, profile];
      return { ...current, draft: { ...current.draft, profiles } };
    });
  };

  const toggleDevice = (equipmentId: string, category: SensoryCategory) => {
    setView((current) => {
      if (current.type !== "scene") return current;
      const exists = current.draft.config.some((item) => item.equipmentId === equipmentId);
      const config = exists
        ? current.draft.config.filter((item) => item.equipmentId !== equipmentId)
        : [...current.draft.config, defaultDevice(equipmentId, category)];
      return { ...current, draft: { ...current.draft, config } };
    });
  };

  const updateDevice = (equipmentId: string, patch: Partial<ISensorySceneDevice>) => {
    setView((current) => {
      if (current.type !== "scene") return current;
      const config = current.draft.config.map((item) => (item.equipmentId === equipmentId ? { ...item, ...patch } : item));
      return { ...current, draft: { ...current.draft, config } };
    });
  };

  const saveScene = () => {
    if (view.type !== "scene") return;
    const draft = { ...view.draft, name: view.draft.name.trim(), description: view.draft.description.trim() };
    if (!draft.name) {
      notify(t("toast_required_name"), "attention");
      return;
    }
    setScenes((current) => {
      const index = current.findIndex((item) => item.id === draft.id);
      if (index < 0) return [...current, draft];
      return current.map((item) => (item.id === draft.id ? draft : item));
    });
    notify(view.isNew ? t("toast_scene_created") : t("toast_scene_saved"));
    openTab("scenes");
  };

  const openNewProtocol = () => {
    setView({
      type: "protocol",
      isNew: true,
      draft: {
        id: nextSequentialId("P", protocols.map((item) => item.id)),
        name: "",
        version: 1,
        areaId: "is",
        objective: "",
        indicated: "",
        contraindication: "",
        observe: "",
        active: true,
        steps: [{ name: t("default_step_name"), minutes: 5, sceneId: firstSceneId(), instruction: "" }],
      },
    });
  };

  const openProtocol = (id: string) => {
    const protocol = protocols.find((item) => item.id === id);
    if (!protocol) return;
    setView({ type: "protocol", isNew: false, draft: clone(protocol) });
  };

  const updateProtocol = (patch: Partial<ISensoryProtocol>) => {
    setView((current) => (current.type === "protocol" ? { ...current, draft: { ...current.draft, ...patch } } : current));
  };

  const updateStep = (index: number, patch: Partial<ISensoryProtocolStep>) => {
    setView((current) => {
      if (current.type !== "protocol") return current;
      const steps = current.draft.steps.map((step, stepIndex) => (stepIndex === index ? { ...step, ...patch } : step));
      return { ...current, draft: { ...current.draft, steps } };
    });
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    setView((current) => {
      if (current.type !== "protocol") return current;
      const target = index + direction;
      if (target < 0 || target >= current.draft.steps.length) return current;
      const steps = [...current.draft.steps];
      const [step] = steps.splice(index, 1);
      if (!step) return current;
      steps.splice(target, 0, step);
      return { ...current, draft: { ...current.draft, steps } };
    });
  };

  const removeStep = (index: number) => {
    setView((current) => {
      if (current.type !== "protocol" || current.draft.steps.length === 1) return current;
      return { ...current, draft: { ...current.draft, steps: current.draft.steps.filter((_, stepIndex) => stepIndex !== index) } };
    });
  };

  const addStep = () => {
    setView((current) => {
      if (current.type !== "protocol") return current;
      const step: ISensoryProtocolStep = { name: t("default_new_step"), minutes: 5, sceneId: firstSceneId(), instruction: "" };
      return { ...current, draft: { ...current.draft, steps: [...current.draft.steps, step] } };
    });
  };

  const saveProtocol = () => {
    if (view.type !== "protocol") return;
    const draft: ISensoryProtocol = {
      ...view.draft,
      name: view.draft.name.trim(),
      objective: view.draft.objective.trim(),
      indicated: view.draft.indicated.trim(),
      contraindication: view.draft.contraindication.trim(),
      observe: view.draft.observe.trim(),
      steps: view.draft.steps.map((step) => ({ ...step, name: step.name.trim(), instruction: step.instruction.trim() })),
    };
    if (!draft.name) {
      notify(t("toast_required_name"), "attention");
      return;
    }
    if (draft.steps.some((step) => !step.name || step.minutes < 1 || !step.sceneId)) {
      notify(t("toast_required_steps"), "attention");
      return;
    }
    const current = protocols.find((item) => item.id === draft.id);
    const used = sessions.some((session) => session.protocolId === draft.id);
    const version = current && used ? current.version + 1 : draft.version;
    const next = { ...draft, version };
    setProtocols((list) => (current ? list.map((item) => (item.id === next.id ? next : item)) : [...list, next]));
    notify(view.isNew ? t("toast_protocol_created") : t("toast_protocol_saved", { version }));
    openTab("protocols");
  };

  const openEquipmentForm = () => setEquipmentForm({ ...EMPTY_EQUIPMENT });

  const updateEquipmentForm = (patch: Partial<ISensoryEquipmentDraft>) => {
    setEquipmentForm((current) => (current ? { ...current, ...patch } : current));
  };

  const saveEquipment = () => {
    if (!equipmentForm) return;
    const name = equipmentForm.name.trim();
    if (!name) {
      notify(t("toast_required_name"), "attention");
      return;
    }
    const item: ISensoryEquipment = {
      id: nextSequentialId("E", equipment.map((entry) => entry.id)),
      name,
      zoneId: equipmentForm.zoneId,
      category: equipmentForm.category,
      system: equipmentForm.system,
      active: true,
    };
    setEquipment((current) => [...current, item]);
    setEquipmentForm(null);
    notify(t("toast_equipment_created"));
  };

  const exportCsv = () => {
    const dash = t("dash");
    const header = [
      t("col_patient"),
      t("col_professional"),
      t("col_area"),
      t("col_protocol"),
      t("col_date"),
      t("col_duration"),
      t("col_engagement_avg"),
      t("col_last_result"),
    ];
    const rows = panel.exportRows.map((row) => [
      row.patientName,
      row.professionalName,
      t(`area_${row.areaId}`),
      row.protocolName || dash,
      formatIsoDate(row.dateIso, locale),
      String(row.durationMin),
      formatDecimal(row.engagement, locale) ?? dash,
      row.result ? t(`result_${row.result}`) : dash,
    ]);
    downloadCsv("sala-sensorial-sessoes.csv", [header, ...rows]);
    notify(t("toast_csv"));
  };

  const protocolUses = (id: string) => sessions.filter((session) => session.protocolId === id).length;
  const sceneProtocolUses = (id: string) => protocols.filter((protocol) => protocol.steps.some((step) => step.sceneId === id)).length;
  const equipmentSceneUses = (id: string) => scenes.filter((scene) => scene.config.some((item) => item.equipmentId === id)).length;

  return {
    loading,
    locale,
    equipment,
    scenes,
    protocols,
    patients,
    professionals,
    sessions,
    filters,
    view,
    panel,
    equipmentForm,
    protocolDuration,
    openTab,
    setFilter,
    clearFilters,
    toggleActive,
    duplicateScene,
    duplicateProtocol,
    openNewScene,
    openScene,
    updateScene,
    toggleSceneProfile,
    toggleDevice,
    updateDevice,
    saveScene,
    openNewProtocol,
    openProtocol,
    updateProtocol,
    updateStep,
    moveStep,
    removeStep,
    addStep,
    saveProtocol,
    openEquipmentForm,
    updateEquipmentForm,
    closeEquipmentForm: () => setEquipmentForm(null),
    saveEquipment,
    exportCsv,
    openReport: () => setView({ type: "report" }),
    printReport: () => window.print(),
    protocolUses,
    sceneProtocolUses,
    equipmentSceneUses,
  };
}

export type SensoryRoomController = ReturnType<typeof useSensoryRoom>;
