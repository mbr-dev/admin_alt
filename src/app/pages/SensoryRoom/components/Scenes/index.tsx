import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { SENSORY_CATEGORY_ICON, SENSORY_PROFILES } from "@/data/constants/sensory-room";
import type { SensoryProfile } from "@/data/models/sensory-room";
import type { SensoryRoomController } from "../../hook";
import { sceneColor } from "../../logic";
import { SceneBadges } from "../ScenePreview";
import * as S from "../../styles";

export function Scenes({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");
  const visible = room.scenes.filter((scene) => !room.filters.sceneProfile || scene.profiles.includes(room.filters.sceneProfile as SensoryProfile));

  return (
    <S.Stack>
      <S.Toolbar>
        <S.Select
          aria-label={t("scenes_filter")}
          value={room.filters.sceneProfile}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => room.setFilter("sceneProfile", event.target.value)}
        >
          <option value="">{t("scenes_filter_all")}</option>
          {SENSORY_PROFILES.map((profile) => <option key={profile} value={profile}>{t(`profile_${profile}`)}</option>)}
        </S.Select>
        <S.Muted>{t(visible.length === 1 ? "scenes_count_one" : "scenes_count", { count: visible.length })}</S.Muted>
        <S.Spacer />
        <S.Button type="button" $variant="primary" onClick={room.openNewScene}>{t("scenes_new")}</S.Button>
      </S.Toolbar>
      {visible.length ? (
        <S.SceneGrid>
          {visible.map((scene) => (
            <S.SceneCard key={scene.id} $inactive={!scene.active}>
              <S.SceneStripe style={{ backgroundColor: sceneColor(scene, room.equipment) }} />
              <S.SceneBody>
                <S.Toolbar>
                  <S.Strong>{scene.name}</S.Strong>
                  {scene.active ? null : <S.Tag>{t("status_inactive")}</S.Tag>}
                </S.Toolbar>
                <S.TagRow>
                  <S.Tag $tone="pink">{t(`goal_${scene.goal}`)}</S.Tag>
                  <S.Tag>{t("intensity_label", { value: t(`intensity_${scene.intensity}`) })}</S.Tag>
                </S.TagRow>
                <S.Muted>{scene.description}</S.Muted>
                <S.Muted>
                  <S.Strong>{t("indicated_for")} </S.Strong>
                  {scene.profiles.map((profile) => t(`profile_${profile}`)).join(" · ") || t("indicated_undefined")}
                </S.Muted>
                <SceneBadges scene={scene} equipment={room.equipment} />
                <S.Muted>
                  {scene.config.map((item) => {
                    const device = room.equipment.find((entry) => entry.id === item.equipmentId);
                    if (!device) return null;
                    return `${SENSORY_CATEGORY_ICON[device.category]} ${device.name}`;
                  }).filter(Boolean).join(" · ")}
                </S.Muted>
                <S.Spacer />
                <S.Toolbar>
                  <S.Button type="button" $size="sm" onClick={() => room.openScene(scene.id)}>{t("scenes_edit")}</S.Button>
                  <S.Button type="button" $size="sm" onClick={() => room.duplicateScene(scene.id)}>{t("action_duplicate")}</S.Button>
                  <S.Button type="button" $size="sm" onClick={() => room.toggleActive("scenes", scene.id)}>
                    {t(scene.active ? "action_inactivate" : "action_reactivate")}
                  </S.Button>
                </S.Toolbar>
              </S.SceneBody>
            </S.SceneCard>
          ))}
        </S.SceneGrid>
      ) : <S.Card><S.Muted>{t("scenes_empty")}</S.Muted></S.Card>}
    </S.Stack>
  );
}
