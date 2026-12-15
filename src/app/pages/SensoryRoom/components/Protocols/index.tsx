import { useTranslation } from "react-i18next";
import type { SensoryRoomController } from "../../hook";
import { sceneColor } from "../../logic";
import * as S from "../../styles";

export function Protocols({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");

  return (
    <S.Stack>
      <S.Toolbar>
        <S.Spacer />
        <S.Button type="button" $variant="primary" onClick={room.openNewProtocol}>{t("protocols_new")}</S.Button>
      </S.Toolbar>
      <S.Card>
        <S.TableWrap>
          <S.Table>
            <thead>
              <tr>
                <S.Th>{t("col_protocol")}</S.Th>
                <S.Th>{t("col_steps_count")}</S.Th>
                <S.Th>{t("col_duration")}</S.Th>
                <S.Th>{t("col_version")}</S.Th>
                <S.Th>{t("col_uses")}</S.Th>
                <S.Th>{t("col_status")}</S.Th>
                <S.Th><S.SrOnly>{t("col_actions")}</S.SrOnly></S.Th>
              </tr>
            </thead>
            <tbody>
              {room.protocols.map((protocol) => (
                <S.Tr key={protocol.id} $inactive={!protocol.active}>
                  <S.Td>
                    <S.Strong>{protocol.name}</S.Strong>
                    <S.Muted>{protocol.indicated}</S.Muted>
                    <S.Timeline aria-label={t("timeline_aria")}>
                      {protocol.steps.map((step, index) => {
                        const scene = room.scenes.find((item) => item.id === step.sceneId);
                        return (
                          <S.TimelineSegment
                            key={`${protocol.id}-${index}`}
                            title={t("timeline_step", { name: step.name, minutes: step.minutes })}
                            style={{ flex: Math.max(step.minutes, 1), backgroundColor: scene ? sceneColor(scene, room.equipment) : "#999999" }}
                          >
                            {step.name} · {step.minutes}′
                          </S.TimelineSegment>
                        );
                      })}
                    </S.Timeline>
                  </S.Td>
                  <S.Td>{protocol.steps.length}</S.Td>
                  <S.Td>{t("duration_min", { count: room.protocolDuration(protocol) })}</S.Td>
                  <S.Td>{t("version_label", { version: protocol.version })}</S.Td>
                  <S.Td>{room.protocolUses(protocol.id)}</S.Td>
                  <S.Td><S.Tag $tone={protocol.active ? "ok" : "neutral"}>{t(protocol.active ? "status_active" : "status_inactive")}</S.Tag></S.Td>
                  <S.Td>
                    <S.Toolbar>
                      <S.Button type="button" $size="sm" onClick={() => room.openProtocol(protocol.id)}>{t("action_edit")}</S.Button>
                      <S.Button type="button" $size="sm" onClick={() => room.duplicateProtocol(protocol.id)}>{t("action_duplicate")}</S.Button>
                      <S.Button type="button" $size="sm" onClick={() => room.toggleActive("protocols", protocol.id)}>
                        {t(protocol.active ? "action_inactivate" : "action_reactivate")}
                      </S.Button>
                    </S.Toolbar>
                  </S.Td>
                </S.Tr>
              ))}
            </tbody>
          </S.Table>
        </S.TableWrap>
      </S.Card>
    </S.Stack>
  );
}
