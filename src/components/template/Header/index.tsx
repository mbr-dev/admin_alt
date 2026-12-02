import * as S from "./styles";
import { useHeader } from "./hook";
import { Language, Menu } from "./components";
import { Breadcrumb } from "..";
import { IoMdExit } from "react-icons/io";
import { IoMenu, IoClose } from "react-icons/io5";
import { FaBell } from "react-icons/fa6";
import { useApi, useStorage } from "@/data/hooks";
import { ConfirmActionModal } from "..";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export function Header() {
  const { URL_FILES } = useApi();
  const { getData } = useStorage();
  const hook = useHeader();
  const { t } = useTranslation("header");
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  const handleConfirmLogout = () => {
    void hook.handleLogout();
    setShowLogoutModal(false);
  };

  return (
    <S.Container>
      <S.Header>
        <S.Menu>
          <S.Button onClick={() => hook.setShowMenu(!hook.showMenu)}>
            {hook.showMenu ? <IoClose /> : <IoMenu />}
          </S.Button>
          <Breadcrumb />
        </S.Menu>

        <S.Infos>
          <Language />
          {hook.isResponsible ? (
            <S.NotificationButton
              type="button"
              aria-label={hook.unreadCount != null && hook.unreadCount > 0 ? t("notifications_aria", { count: hook.unreadCount }) : t("notifications")}
              onClick={() => hook.handleNavigate("/notifications")}
            >
              <FaBell aria-hidden />
              {hook.unreadCount != null && hook.unreadCount > 0 ? (
                <S.NotificationBadge>{hook.unreadCount > 99 ? "99+" : hook.unreadCount}</S.NotificationBadge>
              ) : null}
            </S.NotificationButton>
          ) : null}
          <S.Avatar
            type="button"
            onClick={() => hook.handleNavigate("/profile")}
            aria-label={t("go_to_profile")}
          >
            <img src={`${URL_FILES}images/avatar/${getData("avatar")}.png`} alt="" />
          </S.Avatar>
          <S.ButtonExit onClick={() => setShowLogoutModal(true)}><IoMdExit /></S.ButtonExit>
        </S.Infos>
      </S.Header>

      {hook.showMenu && <Menu isOpen={hook.showMenu} handleNavigate={hook.handleNavigate} />}
      <ConfirmActionModal
        isOpen={showLogoutModal}
        title={t("logout_modal_title")}
        description={t("logout_modal_description")}
        cancelLabel={t("logout_modal_cancel")}
        confirmLabel={t("logout_modal_confirm")}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </S.Container>
  )
}