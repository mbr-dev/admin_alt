import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { SENSORY_EFFECTS, SENSORY_GOALS, SENSORY_INTENSITIES, SENSORY_PROFILES } from "@/data/constants/sensory-room";
import type { SensoryEffect, SensoryGoal, SensoryIntensity } from "@/data/models/sensory-room";
import type { SensoryRoomController } from "../../hook";
import { sceneWarnings } from "../../logic";
import { ScenePreview } from "../ScenePreview";
import * as S from "../../styles";

export function SceneEditor({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");
  if (room.view.type !== "scene") return null;
  const draft = room.view.draft;
  const uses = room.sceneProtocolUses(draft.id);
  const warnings = sceneWarnings(draft, room.equipment);
  const devices = room.equipment.filter((item) => item.category !== "control" && (item.active || draft.config.some((entry) => entry.equipmentId === item.id)));

  return (
    <S.Stack>
      <S.Toolbar>
        <S.Button type="button" $size="sm" onClick={() => room.openTab("scenes")}>{t("back_scenes")}</S.Button>
      </S.Toolbar>
      <S.Title>{t(room.view.isNew ? "scene_new_title" : "scene_edit_title")}</S.Title>
      {!room.view.isNew && uses > 0 ? (
        <S.Alert $tone="warn">{t(uses === 1 ? "scene_used_warning_one" : "scene_used_warning", { count: uses })}</S.Alert>
      ) : null}
      <S.EditorLayout>
        <S.Card>
          <S.Split>
            <S.Field htmlFor="scene-name">
              {t("field_name")}
              <S.Input id="scene-name" value={draft.name} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateScene({ name: event.target.value })} />
            </S.Field>
            <S.Field htmlFor="scene-goal">
              {t("field_goal")}
              <S.FieldSelect id="scene-goal" value={draft.goal} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateScene({ goal: event.target.value as SensoryGoal })}>
                {SENSORY_GOALS.map((goal) => <option key={goal} value={goal}>{t(`goal_${goal}`)}</option>)}
              </S.FieldSelect>
            </S.Field>
          </S.Split>
          <S.Field htmlFor="scene-description">
            {t("field_description")}
            <S.Input id="scene-description" value={draft.description} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateScene({ description: event.target.value })} />
          </S.Field>
          <S.Field htmlFor="scene-intensity">
            {t("field_intensity")}
            <S.FieldSelect id="scene-intensity" value={draft.intensity} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateScene({ intensity: event.target.value as SensoryIntensity })}>
              {SENSORY_INTENSITIES.map((intensity) => <option key={intensity} value={intensity}>{t(`intensity_${intensity}`)}</option>)}
            </S.FieldSelect>
          </S.Field>
          <S.Field>
            {t("field_profiles")}
            <S.Chips>
              {SENSORY_PROFILES.map((profile) => {
                const selected = draft.profiles.includes(profile);
                return (
                  <S.Chip key={profile} type="button" $on={selected} aria-pressed={selected} onClick={() => room.toggleSceneProfile(profile)}>
                    {t(`profile_${profile}`)}
                  </S.Chip>
                );
              })}
            </S.Chips>
          </S.Field>
          <S.Muted>{t("profiles_hint")}</S.Muted>
          <S.SectionTitle>{t("equipment_in_scene")}</S.SectionTitle>
          <S.TableWrap>
            <S.Table>
              <thead>
                <tr>
                  <S.Th>{t("col_equipment")}</S.Th>
                  <S.Th>{t("col_state")}</S.Th>
                  <S.Th>{t("col_intensity")}</S.Th>
                  <S.Th>{t("col_color")}</S.Th>
                  <S.Th>{t("col_content")}</S.Th>
                </tr>
              </thead>
              <tbody>
                {devices.map((item) => {
                  const config = draft.config.find((entry) => entry.equipmentId === item.id);
                  const enabled = !!config;
                  const hasIntensity = item.category === "light" || item.category === "sound";
                  const hasColor = item.category === "light";
                  const hasContent = item.category === "projection" || item.category === "sound" || item.category === "aroma";
                  return (
                    <S.Tr key={item.id}>
                      <S.Td>
                        <S.Strong>{item.name}</S.Strong>
                        <S.Muted>{t(`zone_${item.zoneId}`)}</S.Muted>
                      </S.Td>
                      <S.Td>
                        <S.CheckLabel>
                          <input type="checkbox" checked={enabled} onChange={() => room.toggleDevice(item.id, item.category)} />
                          {t(enabled ? "state_on" : "state_off")}
                        </S.CheckLabel>
                      </S.Td>
                      <S.Td>
                        {hasIntensity && enabled ? (
                          <S.InlineFields>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={config?.intensity ?? 0}
                              aria-label={t("intensity_aria")}
                              onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateDevice(item.id, { intensity: Number(event.target.value) })}
                            />
                            <S.RangeValue>{config?.intensity ?? 0}%</S.RangeValue>
                          </S.InlineFields>
                        ) : null}
                      </S.Td>
                      <S.Td>
                        {hasColor && enabled ? (
                          <S.InlineFields>
                            <input
                              type="color"
                              value={config?.color ?? "#ffffff"}
                              aria-label={t("color_aria")}
                              onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateDevice(item.id, { color: event.target.value })}
                            />
                            <S.Select aria-label={t("col_color")} value={config?.effect ?? "steady"} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateDevice(item.id, { effect: event.target.value as SensoryEffect })}>
                              {SENSORY_EFFECTS.map((effect) => <option key={effect} value={effect}>{t(`effect_${effect}`)}</option>)}
                            </S.Select>
                          </S.InlineFields>
                        ) : null}
                      </S.Td>
                      <S.Td>
                        {hasContent && enabled ? (
                          <S.Input
                            aria-label={t("col_content")}
                            placeholder={t("content_placeholder")}
                            value={config?.content ?? ""}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateDevice(item.id, { content: event.target.value })}
                          />
                        ) : null}
                      </S.Td>
                    </S.Tr>
                  );
                })}
              </tbody>
            </S.Table>
          </S.TableWrap>
        </S.Card>
        <S.PreviewCard id="scene-preview">
          <ScenePreview scene={draft} equipment={room.equipment} />
          <S.SectionTitle>{t("warnings_title")}</S.SectionTitle>
          <S.TagRow>
            {warnings.flashing ? <S.Tag $tone="error">{t("badge_flash")}</S.Tag> : null}
            {warnings.aroma ? <S.Tag $tone="warn">{t("badge_aroma")}</S.Tag> : null}
            {warnings.volume ? <S.Tag>{t("badge_volume", { value: warnings.volume })}</S.Tag> : null}
            {!warnings.flashing && !warnings.aroma && !warnings.volume ? <S.Tag $tone="ok">{t("badge_clear")}</S.Tag> : null}
          </S.TagRow>
        </S.PreviewCard>
      </S.EditorLayout>
      <S.ActionBar>
        <S.Button type="button" onClick={() => room.openTab("scenes")}>{t("cancel")}</S.Button>
        <S.Button type="button" $variant="primary" onClick={room.saveScene}>{t("save_scene")}</S.Button>
      </S.ActionBar>
    </S.Stack>
  );
}
