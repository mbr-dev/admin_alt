import type { ChangeEvent, MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { SENSORY_CATEGORIES, SENSORY_CATEGORY_ICON, SENSORY_SYSTEMS, SENSORY_ZONES } from "@/data/constants/sensory-room";
import type { SensoryCategory, SensorySystem, SensoryZoneId } from "@/data/models/sensory-room";
import type { SensoryRoomController } from "../../hook";
import * as S from "../../styles";

export function Equipment({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");

  return (
    <S.ZoneStack>
      <S.Toolbar>
        <S.Muted>{t("equipment_intro")}</S.Muted>
        <S.Spacer />
        <S.Button type="button" $variant="primary" onClick={room.openEquipmentForm}>{t("equipment_new")}</S.Button>
      </S.Toolbar>
      {SENSORY_ZONES.map((zoneId) => {
        const list = room.equipment.filter((item) => item.zoneId === zoneId);
        if (!list.length) return null;
        return (
          <S.Card key={zoneId}>
            <S.SectionTitle>{t("zone_title", { name: t(`zone_${zoneId}`) })}</S.SectionTitle>
            <S.TableWrap>
              <S.Table>
                <thead>
                  <tr>
                    <S.Th>{t("col_equipment")}</S.Th>
                    <S.Th>{t("col_category")}</S.Th>
                    <S.Th>{t("col_system")}</S.Th>
                    <S.Th>{t("col_control")}</S.Th>
                    <S.Th>{t("col_used")}</S.Th>
                    <S.Th>{t("col_status")}</S.Th>
                    <S.Th><S.SrOnly>{t("col_actions")}</S.SrOnly></S.Th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((item) => {
                    const uses = room.equipmentSceneUses(item.id);
                    return (
                      <S.Tr key={item.id} $inactive={!item.active}>
                        <S.Td><S.Strong>{`${SENSORY_CATEGORY_ICON[item.category]} ${item.name}`}</S.Strong></S.Td>
                        <S.Td>{t(`category_${item.category}`)}</S.Td>
                        <S.Td>{t(`system_${item.system}`)}</S.Td>
                        <S.Td><S.Tag>{t("control_manual")}</S.Tag></S.Td>
                        <S.Td>{t(uses === 1 ? "used_scene" : "used_scenes", { count: uses })}</S.Td>
                        <S.Td><S.Tag $tone={item.active ? "ok" : "neutral"}>{t(item.active ? "status_active" : "status_inactive")}</S.Tag></S.Td>
                        <S.Td>
                          <S.Button type="button" $size="sm" onClick={() => room.toggleActive("equipment", item.id)}>
                            {t(item.active ? "action_inactivate" : "action_reactivate")}
                          </S.Button>
                        </S.Td>
                      </S.Tr>
                    );
                  })}
                </tbody>
              </S.Table>
            </S.TableWrap>
          </S.Card>
        );
      })}
      <S.Alert $tone="info">{t("equipment_info")}</S.Alert>
      {room.equipmentForm ? <EquipmentForm room={room} /> : null}
    </S.ZoneStack>
  );
}

function EquipmentForm({ room }: { room: SensoryRoomController }) {
  const { t } = useTranslation("sensoryRoom");
  const form = room.equipmentForm;
  if (!form) return null;

  return (
    <S.ModalBackdrop onClick={room.closeEquipmentForm}>
      <S.ModalCard role="dialog" aria-modal="true" aria-labelledby="equipment-form-title" onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}>
        <S.ModalTitle id="equipment-form-title">{t("equipment_new_title")}</S.ModalTitle>
        <S.Stack>
          <S.Field htmlFor="equipment-name">
            {t("field_name")}
            <S.Input id="equipment-name" value={form.name} onChange={(event: ChangeEvent<HTMLInputElement>) => room.updateEquipmentForm({ name: event.target.value })} />
          </S.Field>
          <S.Field htmlFor="equipment-zone">
            {t("equipment_zone")}
            <S.FieldSelect id="equipment-zone" value={form.zoneId} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateEquipmentForm({ zoneId: event.target.value as SensoryZoneId })}>
              {SENSORY_ZONES.map((zoneId) => <option key={zoneId} value={zoneId}>{t(`zone_${zoneId}`)}</option>)}
            </S.FieldSelect>
          </S.Field>
          <S.Field htmlFor="equipment-category">
            {t("equipment_category")}
            <S.FieldSelect id="equipment-category" value={form.category} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateEquipmentForm({ category: event.target.value as SensoryCategory })}>
              {SENSORY_CATEGORIES.map((category) => <option key={category} value={category}>{t(`category_${category}`)}</option>)}
            </S.FieldSelect>
          </S.Field>
          <S.Field htmlFor="equipment-system">
            {t("equipment_system")}
            <S.FieldSelect id="equipment-system" value={form.system} onChange={(event: ChangeEvent<HTMLSelectElement>) => room.updateEquipmentForm({ system: event.target.value as SensorySystem })}>
              {SENSORY_SYSTEMS.map((system) => <option key={system} value={system}>{t(`system_${system}`)}</option>)}
            </S.FieldSelect>
          </S.Field>
          <S.Muted>{t("equipment_control_hint")}</S.Muted>
          <S.Toolbar>
            <S.Spacer />
            <S.Button type="button" onClick={room.closeEquipmentForm}>{t("cancel")}</S.Button>
            <S.Button type="button" $variant="primary" onClick={room.saveEquipment}>{t("save")}</S.Button>
          </S.Toolbar>
        </S.Stack>
      </S.ModalCard>
    </S.ModalBackdrop>
  );
}
