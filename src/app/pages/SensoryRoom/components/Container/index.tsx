import { useTranslation } from "react-i18next";
import type { SensoryTab } from "@/data/models/sensory-room";
import { useSensoryRoom } from "../../hook";
import { Equipment } from "../Equipment";
import { Panel } from "../Panel";
import { ProtocolEditor } from "../ProtocolEditor";
import { Protocols } from "../Protocols";
import { SceneEditor } from "../SceneEditor";
import { Scenes } from "../Scenes";
import * as S from "../../styles";

const TABS: SensoryTab[] = ["panel", "protocols", "scenes", "equipment"];

export function Container() {
  const { t } = useTranslation("sensoryRoom");
  const room = useSensoryRoom();

  if (room.loading) {
    return (
      <S.Page aria-busy="true">
        <S.SrOnly>{t("loading")}</S.SrOnly>
        <S.SkeletonLine />
        <S.SkeletonTabs>
          {TABS.map((tab) => <S.SkeletonPill key={tab} />)}
        </S.SkeletonTabs>
        <S.KpiGrid>
          {Array.from({ length: 4 }, (_, index) => <S.SkeletonCard key={index} />)}
        </S.KpiGrid>
        <S.SkeletonBlock />
      </S.Page>
    );
  }

  const showHeading = room.view.type === "tabs";

  return (
    <S.Page>
      {showHeading ? (
        <S.Heading>
          <S.HeadingRow>
            <S.Title>{t("title")}</S.Title>
            <S.Tag $tone="pink">{t("mock_badge")}</S.Tag>
          </S.HeadingRow>
          <S.Subtitle>{t("subtitle")}</S.Subtitle>
          <S.Tabs role="tablist" aria-label={t("tabs_label")}>
            {TABS.map((tab) => {
              const selected = room.view.type === "tabs" && room.view.tab === tab;
              return (
                <S.Tab key={tab} type="button" role="tab" id={`sensory-tab-${tab}`} aria-selected={selected} aria-controls={`sensory-panel-${tab}`} $active={selected} onClick={() => room.openTab(tab)}>
                  {t(`tab_${tab}`)}
                </S.Tab>
              );
            })}
          </S.Tabs>
        </S.Heading>
      ) : null}

      {room.view.type === "tabs" && room.view.tab === "panel" ? <div role="tabpanel" id="sensory-panel-panel" aria-labelledby="sensory-tab-panel"><Panel room={room} mode="dashboard" /></div> : null}
      {room.view.type === "tabs" && room.view.tab === "protocols" ? <div role="tabpanel" id="sensory-panel-protocols" aria-labelledby="sensory-tab-protocols"><Protocols room={room} /></div> : null}
      {room.view.type === "tabs" && room.view.tab === "scenes" ? <div role="tabpanel" id="sensory-panel-scenes" aria-labelledby="sensory-tab-scenes"><Scenes room={room} /></div> : null}
      {room.view.type === "tabs" && room.view.tab === "equipment" ? <div role="tabpanel" id="sensory-panel-equipment" aria-labelledby="sensory-tab-equipment"><Equipment room={room} /></div> : null}
      {room.view.type === "scene" ? <SceneEditor room={room} /> : null}
      {room.view.type === "protocol" ? <ProtocolEditor room={room} /> : null}
      {room.view.type === "report" ? <Panel room={room} mode="report" /> : null}
    </S.Page>
  );
}
