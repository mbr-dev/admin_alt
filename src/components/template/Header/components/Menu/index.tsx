import * as S from "./styles";
import { useMenu } from "./hook";
import { cn } from "@/lib/utils";
import { MENU_LIST } from "@/data/constants";
import { UserRole } from "@/data/constants/user-roles";
import { Home } from "@/data/services";
import { getCachedResponsibleFreeSlots } from "@/data/services/Home";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useStorage } from "@/data/hooks";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface MenuProps {
  isOpen: boolean;
  handleNavigate: (route: string) => void;
}

export const Menu = ({ isOpen, handleNavigate }: MenuProps) => {
  const { t } = useTranslation("header");
  const hook = useMenu();
  const { getData } = useStorage();
  const { getResponsibleDatasForHomeALTClinic } = Home();
  const hierarchy = Number(getData("hierarquia"));
  const isResponsible = hierarchy === UserRole.RESPONSIBLE;
  const [freeSlots, setFreeSlots] = useState<number | null>(getCachedResponsibleFreeSlots());

  useEffect(() => {
    if (!isResponsible) return;

    const cached = getCachedResponsibleFreeSlots();
    if (cached != null) {
      setFreeSlots(cached);
      return;
    }

    let active = true;
    void getResponsibleDatasForHomeALTClinic().then((data) => {
      if (active && data) setFreeSlots(data.vagas_livres);
    });

    return () => {
      active = false;
    };
  }, [isResponsible]);

  return (
    <S.Container className={cn("", isOpen ? "animate-slidein-50dvw-0dvw" : "animate-slideout-50dvw-0dvw")}>
      {MENU_LIST.map((item, index) => {
        return (item.hierarchy.includes(hierarchy) && item.status === 1) && (
          <S.Main
            key={index}
            onClick={() => handleNavigate(item.route)}
          >
            <S.Item
              className={cn("", hook.isThatRout === item.id && "bg-mbr-red-20")}
              onClick={() => hook.handleDropDown(item.id)}
            >
              <S.ItemText title={item.name[Number(getData("id_idioma"))]}>
                <img src={item.icon} alt={`Icon ${item.name}`} />
                <p title={t(item.name)}>{t(item.name)}</p>
                {item.subMenu.length > 0 && (hook.dropDown === item.id ? <FaChevronUp /> : <FaChevronDown />)}
              </S.ItemText>

              {hook.dropDown === item.id && item.subMenu.length > 0 && 
                <S.Dropdown>
                  {item.subMenu.map((subItem, subIndex) => {
                    const hideNewChildRegistration = subItem.route === "/child-registration" && isResponsible && freeSlots === 0;
                    return subItem.hierarchy.includes(hierarchy) && !hideNewChildRegistration && (
                      <S.DropdownItem
                        key={subIndex}
                        title={t(subItem.name)}
                        onClick={() => handleNavigate(subItem.route)}
                      >
                        <p>{t(subItem.name)}</p>
                      </S.DropdownItem>
                    )
                  })}
                </S.Dropdown>
              }
            </S.Item>
          </S.Main>
        )
      })}
    </S.Container>
  )
}