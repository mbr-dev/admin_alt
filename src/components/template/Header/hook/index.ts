import { useStorage } from "@/data/hooks";
import { UserRole } from "@/data/constants/user-roles";
import { NOTIFICATION_COUNT_REFRESH_EVENT, Notification } from "@/data/services";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useHeader = () => {
  const { getData, removeAll } = useStorage();
  const { countNotification } = Notification();
  const navigate = useNavigate();
  const isResponsible = Number(getData("hierarquia")) === UserRole.RESPONSIBLE;
  const userId = Number(getData("id"));

  const [showMenu, setShowMenu] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number | null>(null);

  useEffect(() => {
    if (!isResponsible || !Number.isFinite(userId) || userId <= 0) return;

    let active = true;

    const loadCount = async () => {
      const count = await countNotification(userId);
      if (active && count != null) setUnreadCount(count);
    };

    void loadCount();
    const refreshCount = () => {
      void loadCount();
    };
    window.addEventListener(NOTIFICATION_COUNT_REFRESH_EVENT, refreshCount);

    return () => {
      active = false;
      window.removeEventListener(NOTIFICATION_COUNT_REFRESH_EVENT, refreshCount);
    };
    // countNotification é recriado a cada render junto com o axios; a consulta depende do usuário.
  }, [isResponsible, userId]);

  const handleNavigate = (route: string) => {
    if (route === "NO") return;
    setShowMenu(false);
    navigate(route);
  };

  const handleLogout = async () => {
    removeAll();
    sessionStorage.removeItem("home-data");
    sessionStorage.removeItem("profile-data");
    sessionStorage.removeItem("didactic-module");
    sessionStorage.removeItem("monitoring-data");
    sessionStorage.removeItem("class-teacher");
    sessionStorage.removeItem("class-cood");
    sessionStorage.removeItem("class-sme");
    setShowMenu(false);
    navigate("/login", { replace: true });
  };

  return { showMenu, setShowMenu, handleLogout, handleNavigate, isResponsible, unreadCount };
};
