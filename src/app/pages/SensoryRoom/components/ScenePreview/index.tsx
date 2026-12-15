import { useTranslation } from "react-i18next";
import { SENSORY_CATEGORY_ICON } from "@/data/constants/sensory-room";
import type { ISensoryEquipment, ISensoryScene } from "@/data/models/sensory-room";
import { sceneWarnings } from "../../logic";
import * as S from "../../styles";

interface ScenePreviewProps {
  scene: ISensoryScene;
  equipment: ISensoryEquipment[];
  compact?: boolean;
}

function deviceOf(equipment: ISensoryEquipment[], id: string) {
  return equipment.find((item) => item.id === id);
}

export function ScenePreview({ scene, equipment, compact = false }: ScenePreviewProps) {
  const { t } = useTranslation("sensoryRoom");
  const warnings = sceneWarnings(scene, equipment);
  const configOf = (id: string) => scene.config.find((item) => item.equipmentId === id);
  const light = scene.config.find((item) => {
    const device = deviceOf(equipment, item.equipmentId);
    return !!item.color && device?.category === "light" && (item.equipmentId === "E1" || item.equipmentId === "E2");
  }) ?? scene.config.find((item) => {
    const device = deviceOf(equipment, item.equipmentId);
    return !!item.color && device?.category === "light";
  });
  const color = light?.color ?? "#2A2F3D";
  const intensity = light ? (light.intensity ?? 50) / 100 : 0.1;
  const wallOpacity = (0.25 + intensity * 0.75).toFixed(2);
  const sideOpacity = (0.12 + intensity * 0.4).toFixed(2);
  const projection = scene.config.find((item) => deviceOf(equipment, item.equipmentId)?.category === "projection" && item.content);
  const sound = scene.config.find((item) => deviceOf(equipment, item.equipmentId)?.category === "sound");
  const aroma = scene.config.find((item) => deviceOf(equipment, item.equipmentId)?.category === "aroma");
  const notes = sound ? Math.max(1, Math.round((sound.intensity ?? 0) / 15)) : 0;
  const legend = [
    light ? t(light.effect === "pulsing" ? "preview_light_pulse" : "preview_light", { value: light.intensity ?? 0 }) : "",
    sound ? (sound.content ? t("preview_sound_content", { value: sound.intensity ?? 0, content: sound.content }) : t("preview_sound", { value: sound.intensity ?? 0 })) : "",
    aroma ? (aroma.content ? t("preview_aroma_content", { content: aroma.content }) : t("preview_aroma")) : "",
  ].filter(Boolean);

  return (
    <div>
      {!compact ? <S.PreviewLabel>{t("preview_title")}</S.PreviewLabel> : null}
      <svg viewBox="0 0 400 240" width="100%" role="img" aria-label={t("preview_aria", { name: scene.name || t("scene_new_title") })}>
        <rect width="400" height="240" fill="#141826" rx="12" />
        <rect x="40" y="20" width="320" height="160" fill={color} opacity={wallOpacity} />
        <polygon points="0,0 40,20 40,180 0,240" fill={color} opacity={sideOpacity} />
        <polygon points="400,0 360,20 360,180 400,240" fill={color} opacity={sideOpacity} />
        <polygon points="0,240 40,180 360,180 400,240" fill="#2B3142" />
        {projection ? (
          <>
            <rect x="110" y="40" width="180" height="90" rx="6" fill="#ffffff" opacity="0.18" />
            <text x="200" y="90" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
              {`${SENSORY_CATEGORY_ICON.projection} ${projection.content || t("projection_fallback")}`}
            </text>
          </>
        ) : null}
        {configOf("E7") ? (
          <>
            <rect x="62" y="40" width="22" height="138" rx="11" fill="#7FD3FF" opacity="0.35" />
            {Array.from({ length: 5 }, (_, index) => (
              <circle key={index} cx={68 + (index % 2) * 10} cy={150 - index * 18} r="4" fill="#fff" opacity="0.8" />
            ))}
          </>
        ) : null}
        {configOf("E9") ? Array.from({ length: 9 }, (_, index) => (
          <line key={index} x1="330" y1="178" x2={305 + index * 7} y2={120 - (index % 3) * 12} stroke={`hsl(${index * 40}, 90%, 70%)`} strokeWidth="2" opacity="0.8" />
        )) : null}
        {configOf("E6") ? Array.from({ length: 9 }, (_, index) => (
          <rect key={index} x={300 + (index % 3) * 14} y={60 + Math.floor(index / 3) * 14} width="12" height="12" rx="2" fill={`hsl(${index * 50}, 60%, 65%)`} />
        )) : null}
        {configOf("E8") ? (
          <>
            <line x1="250" y1="20" x2="240" y2="150" stroke="#ddd" strokeWidth="2" />
            <line x1="290" y1="20" x2="280" y2="150" stroke="#ddd" strokeWidth="2" />
            <rect x="232" y="148" width="56" height="8" rx="3" fill="#C98A4B" />
          </>
        ) : null}
        {configOf("E13") ? (
          <>
            <rect x="150" y="196" width="100" height="18" rx="6" fill="#6C7AA8" />
            <text x="200" y="209" textAnchor="middle" fill="#fff" fontSize="10">{t("weight_label")}</text>
          </>
        ) : null}
        {Array.from({ length: notes }, (_, index) => (
          <text key={index} x={110 + index * 30} y={168 - (index % 2) * 10} fill="#fff" fontSize="16" opacity="0.85">♪</text>
        ))}
        {aroma ? <text x="345" y="225" fill="#B8F5C8" fontSize="20">🌿</text> : null}
      </svg>
      <S.Legend>{legend.join(" · ") || t("preview_empty")}</S.Legend>
      {warnings.flashing ? <S.Tag $tone="error">{t("badge_flash_safe")}</S.Tag> : null}
    </div>
  );
}

export function SceneBadges({ scene, equipment }: { scene: ISensoryScene; equipment: ISensoryEquipment[] }) {
  const { t } = useTranslation("sensoryRoom");
  const warnings = sceneWarnings(scene, equipment);
  if (!warnings.flashing && !warnings.aroma && !warnings.volume) return null;

  return (
    <S.TagRow>
      {warnings.flashing ? <S.Tag $tone="error">{t("badge_flash")}</S.Tag> : null}
      {warnings.aroma ? <S.Tag $tone="warn">{t("badge_aroma")}</S.Tag> : null}
      {warnings.volume ? <S.Tag>{t("badge_volume", { value: warnings.volume })}</S.Tag> : null}
    </S.TagRow>
  );
}
