import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { SENSORY_AREAS } from "@/data/constants/sensory-room";
import type { SensoryAreaId } from "@/data/models/sensory-room";
import type { SensoryRoomController } from "../../hook";
import { sceneColor, sceneWarnings } from "../../logic";
import * as S from "../../styles";

export function ProtocolEditor({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");
  if (room.view.type !== "protocol") return null;
  const draft = room.view.draft;
  const used = !room.view.isNew && room.sessions.some((session) => session.protocolId === draft.id);

  return (
    <S.Stack>
      <S.Toolbar>
        <S.Button type="button" $size="sm" onClick={() => room.openTab("protocols")}>{t("back_protocols")}</S.Button>
      </S.Toolbar>
      <S.HeadingRow>
        <S.Title>{t(room.view.isNew ? "protocol_new_title" : "protocol_edit_title")}</S.Title>
        {room.view.isNew ? null : <S.Tag>{t("version_label", { version: draft.version })}</S.Tag>}
      </S.HeadingRow>
      {used ? <S.Alert $tone="info">{t("protocol_version_notice", { next: draft.version + 1, current: draft.version })}</S.Alert> : null}
      <S.Card>
        <S.Split>
          <S.Field htmlFor="protocol-name">
            {t("field_name")}
            <S.Input id="protocol-name" value={draft.name} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateProtocol({ name: event.target.value })} />
          </S.Field>
          <S.Field htmlFor="protocol-area">
            {t("field_area")}
            <S.FieldSelect id="protocol-area" value={draft.areaId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateProtocol({ areaId: event.target.value as SensoryAreaId })}>
              {SENSORY_AREAS.map((areaId) => <option key={areaId} value={areaId}>{t(`area_${areaId}`)}</option>)}
            </S.FieldSelect>
          </S.Field>
        </S.Split>
        <S.Field htmlFor="protocol-objective">
          {t("field_objective")}
          <S.TextArea id="protocol-objective" value={draft.objective} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => room.updateProtocol({ objective: event.target.value })} />
        </S.Field>
        <S.Split>
          <S.Field htmlFor="protocol-indicated">
            {t("field_indicated")}
            <S.TextArea id="protocol-indicated" value={draft.indicated} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => room.updateProtocol({ indicated: event.target.value })} />
          </S.Field>
          <S.Field htmlFor="protocol-contra">
            {t("field_contra")}
            <S.TextArea id="protocol-contra" value={draft.contraindication} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => room.updateProtocol({ contraindication: event.target.value })} />
          </S.Field>
        </S.Split>
        <S.Field htmlFor="protocol-observe">
          {t("field_observe")}
          <S.TextArea id="protocol-observe" value={draft.observe} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => room.updateProtocol({ observe: event.target.value })} />
        </S.Field>
      </S.Card>
      <S.Card>
        <S.Toolbar>
          <S.SectionTitle>{t("steps_title")}</S.SectionTitle>
          <S.Spacer />
          <S.Strong>{t("steps_total", { count: room.protocolDuration(draft) })}</S.Strong>
        </S.Toolbar>
        <S.Timeline aria-label={t("timeline_aria")}>
          {draft.steps.map((step, index) => {
            const scene = room.scenes.find((item) => item.id === step.sceneId);
            return (
              <S.TimelineSegment
                key={`${draft.id}-preview-${index}`}
                title={t("timeline_step", { name: step.name, minutes: step.minutes })}
                style={{ flex: Math.max(step.minutes, 1), backgroundColor: scene ? sceneColor(scene, room.equipment) : "#999999" }}
              >
                {step.name || t("step_label", { index: index + 1 })} · {step.minutes}′
              </S.TimelineSegment>
            );
          })}
        </S.Timeline>
        {draft.steps.map((step, index) => (
          <S.StepCard key={`${draft.id}-step-${index}`}>
            <S.Toolbar>
              <S.Strong>{t("step_label", { index: index + 1 })}</S.Strong>
              <S.Spacer />
              <S.Button type="button" $size="sm" aria-label={t("move_up")} disabled={index === 0} onClick={() => room.moveStep(index, -1)}>↑</S.Button>
              <S.Button type="button" $size="sm" aria-label={t("move_down")} disabled={index === draft.steps.length - 1} onClick={() => room.moveStep(index, 1)}>↓</S.Button>
              <S.Button type="button" $size="sm" $variant="danger" disabled={draft.steps.length === 1} onClick={() => room.removeStep(index)}>{t("remove_step")}</S.Button>
            </S.Toolbar>
            <S.Triple>
              <S.Field htmlFor={`step-name-${index}`}>
                {t("field_name")}
                <S.Input id={`step-name-${index}`} value={step.name} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateStep(index, { name: event.target.value })} />
              </S.Field>
              <S.Field htmlFor={`step-minutes-${index}`}>
                {t("field_minutes")}
                <S.Input id={`step-minutes-${index}`} type="number" min={1} value={step.minutes} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateStep(index, { minutes: Number(event.target.value) })} />
              </S.Field>
              <S.Field htmlFor={`step-scene-${index}`}>
                {t("field_scene")}
                <S.FieldSelect id={`step-scene-${index}`} value={step.sceneId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateStep(index, { sceneId: event.target.value })}>
                  {room.scenes.filter((scene) => scene.active || scene.id === step.sceneId).map((scene) => (
                    <option key={scene.id} value={scene.id}>
                      {sceneWarnings(scene, room.equipment).flashing ? t("scene_flash_option", { name: scene.name }) : scene.name}
                    </option>
                  ))}
                </S.FieldSelect>
              </S.Field>
            </S.Triple>
            <S.Field htmlFor={`step-instruction-${index}`}>
              {t("field_instruction")}
              <S.Input id={`step-instruction-${index}`} value={step.instruction} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateStep(index, { instruction: event.target.value })} />
            </S.Field>
          </S.StepCard>
        ))}
        <S.Button type="button" onClick={room.addStep}>{t("add_step")}</S.Button>
      </S.Card>
      <S.ActionBar>
        <S.Button type="button" onClick={() => room.openTab("protocols")}>{t("cancel")}</S.Button>
        <S.Button type="button" $variant="primary" onClick={room.saveProtocol}>{t("save_protocol")}</S.Button>
      </S.ActionBar>
    </S.Stack>
  );
}
