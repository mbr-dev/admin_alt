import { UserRole } from "./user-roles";
import { ImgSVG } from "@/components/images";

interface IMENU_LIST {
  id: number;
  route: string;
  name: string;
  icon: string;
  hierarchy: number[];
  status: number;
  subMenu: {
    id: number;
    route: string;
    name: string[] | string;
    hierarchy: number[];
  }[];
}

export const MENU_LIST: IMENU_LIST[] = [
  {
    id: 0,
    status: 1,
    route: "/",
    name: "home",
    icon: ImgSVG.Home,
    hierarchy: [UserRole.ADMIN, UserRole.COORDINATOR, UserRole.SECRETARY, UserRole.STUDENT, UserRole.TEACHER, UserRole.RESPONSIBLE],
    subMenu: []
  },
  {
    id: 1,
    status: 1,
    route: "NO",
    name: "management",
    icon: ImgSVG.Gestao,
    hierarchy: [UserRole.ADMIN, UserRole.COORDINATOR, UserRole.SECRETARY, UserRole.TEACHER, UserRole.RESPONSIBLE],
    subMenu: [
      {
        id: 0,
        route: "/monitoring",
        name: "management_monitoring",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN]
      },
      {
        id: 1,
        route: "/indicators",
        name: "management_indicators",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN, UserRole.TEACHER, UserRole.COORDINATOR, UserRole.RESPONSIBLE]
      },
      {
        id: 2,
        route: "/units",
        name: "management_units",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN]
      },
      {
        id: 3,
        route: "/professionals",
        name: "management_professionals",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN, UserRole.COORDINATOR]
      },
      {
        id: 4,
        route: "/students",
        name: "management_students",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN, UserRole.TEACHER, UserRole.COORDINATOR]
      },
      {
        id: 8,
        route: "/child-registration",
        name: "management_child_registration",
        hierarchy: [UserRole.RESPONSIBLE]
      },
      {
        id: 5,
        route: "/groups",
        name: "management_groups",
        hierarchy: [UserRole.ADMIN, UserRole.TEACHER, UserRole.COORDINATOR]
      },
      {
        id: 7,
        route: "/classes",
        name: "management_classes",
        hierarchy: [UserRole.SECRETARY, UserRole.ADMIN, UserRole.COORDINATOR, UserRole.TEACHER]
      },
      {
        id: 6,
        route: "/alt_session",
        name: "alt_session",
        hierarchy: [UserRole.ADMIN, UserRole.TEACHER, UserRole.COORDINATOR, UserRole.SECRETARY]
      },
      {
        id: 10,
        route: "/sensory-room",
        name: "sensory_room",
        hierarchy: [UserRole.ADMIN, UserRole.COORDINATOR, UserRole.SECRETARY]
      },
    ]
  },
  {
    id: 4,
    status: 0,
    route: "NO",
    name: "learning",
    icon: ImgSVG.Books,
    hierarchy: [UserRole.STUDENT, UserRole.TEACHER],
    subMenu: [
      {
        id: 1,
        route: "/didactic",
        name: "learning_literacy",
        hierarchy: [UserRole.TEACHER, UserRole.STUDENT]
      }
    ]
  },
  {
    id: 2,
    status: 1,
    route: "/profile",
    name: "profile",
    icon: ImgSVG.Perfil,
    hierarchy: [UserRole.COORDINATOR, UserRole.STUDENT, UserRole.TEACHER, UserRole.RESPONSIBLE],
    subMenu: []
  },
  {
    id: 9,
    status: 1,
    route: "/notifications",
    name: "notifications",
    icon: ImgSVG.Notification,
    hierarchy: [UserRole.RESPONSIBLE],
    subMenu: []
  },
  {
    id: 3,
    status: 1,
    route: "/support",
    name: "support",
    icon: ImgSVG.Suport,
    hierarchy: [UserRole.ADMIN, UserRole.COORDINATOR, UserRole.SECRETARY, UserRole.STUDENT, UserRole.TEACHER, UserRole.RESPONSIBLE],
    subMenu: []
  },
]