import {
  AiOutlineCalendar,
  AiOutlineUser,
  AiOutlinePullRequest,
  AiOutlineUserAdd,
  AiOutlineFileDone,
} from "react-icons/ai";
import { FiUsers, FiCheckSquare, FiSettings } from "react-icons/fi";

export const navItemsByRole = {
  ROLE_ADMIN: [
    { path: "/home", label: "Календарь", icon: <AiOutlineCalendar /> },
    { path: "/home-28", label: "Кандидаты", icon: <FiUsers /> },
    { path: "/home-27", label: "Результаты", icon: <FiCheckSquare /> },
    { path: "/home-26", label: "Пользователи", icon: <AiOutlineUser /> },
    { path: "/home-25", label: "Настройки", icon: <FiSettings /> },
  ],
  ROLE_HR: [
    { path: "/home", label: "Календарь", icon: <AiOutlineCalendar /> },
    { path: "/home-24", label: "Мои кандидаты", icon: <FiUsers /> },
    { path: "/home-23", label: "Запрос слота", icon: <AiOutlinePullRequest /> },
  ],
  ROLE_CURATOR: [
    { path: "/home", label: "Календарь", icon: <AiOutlineCalendar /> },
    { path: "/home-22", label: "Записи кандидатов", icon: <FiUsers /> },
    {
      path: "/home-21",
      label: "Добавить HR-специалиста",
      icon: <AiOutlineUserAdd />,
    },
    {
      path: "/home-10",
      label: "Добавить полиграфолога",
      icon: <AiOutlineUserAdd />,
    },
    {
      path: "/home-11",
      label: "Добавить кандидата",
      icon: <AiOutlineUserAdd />,
    },
  ],
  ROLE_POLYGRAPHOLOGIST: [
    { path: "/home", label: "Календарь", icon: <AiOutlineCalendar /> },
    { path: "/home-12", label: "Мои кандидаты", icon: <FiUsers /> },
    { path: "/home-13", label: "Заключения", icon: <AiOutlineFileDone /> },
  ],
};
