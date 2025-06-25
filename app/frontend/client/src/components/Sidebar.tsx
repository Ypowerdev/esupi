import React from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { FiUsers, FiCheckSquare, FiSettings } from "react-icons/fi";
import {
  AiOutlineCalendar,
  AiOutlineUser,
  AiOutlinePullRequest,
  AiOutlineUserAdd,
  AiOutlineFileDone,
} from "react-icons/ai";

interface NavItemProps {
  path: string;
  label: string;
  icon: React.ReactElement;
  isActive?: boolean;
  onClick?: () => void;
}

const NavItem = ({ path, label, icon, isActive, onClick }: NavItemProps) => (
  <a
    onClick={onClick}
    className={cn(
      "group flex items-center px-4 py-2 text-base font-medium cursor-pointer",
      isActive
        ? "bg-green-800 text-white"
        : "text-neutral-500 hover:bg-neutral-100"
    )}
  >
    <span className="mr-3 text-xl">
      {React.cloneElement(icon, {
        className: cn("w-5 h-5", isActive ? "text-white" : "text-neutral-500"),
      })}
    </span>
    {label}
  </a>
);

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [location, setLocation] = useLocation();
  const { logoutMutation, user } = useAuth();
  const userRole = user
    ? user.roles.filter((role) => role !== "ROLE_USER")[0]
    : "";

  let navItems: NavItemProps[] = [];

  switch (userRole) {
    case "ROLE_ADMIN":
      navItems = [
        {
          path: "/home",
          label: "Календарь",
          icon: <AiOutlineCalendar />,
        },
        {
          path: "/home-28",
          label: "Кандидаты",
          icon: <FiUsers />,
        },
        {
          path: "/home-27",
          label: "Результаты",
          icon: <FiCheckSquare />,
        },
        {
          path: "/home-26",
          label: "Пользователи",
          icon: <AiOutlineUser />,
        },
        {
          path: "/home-25",
          label: "Настройки",
          icon: <FiSettings />,
        },
      ];
      break;
    case "ROLE_HR":
      navItems = [
        {
          path: "/home",
          label: "Календарь",
          icon: <AiOutlineCalendar />,
        },
        {
          path: "/home-24",
          label: "Мои кандидаты",
          icon: <FiUsers />,
        },
        {
          path: "/home-23",
          label: "Запрос слота",
          icon: <AiOutlinePullRequest />,
        },
      ];
      break;
    case "ROLE_CURATOR":
      navItems = [
        {
          path: "/home",
          label: "Календарь",
          icon: <AiOutlineCalendar />,
        },
        {
          path: "/home-22",
          label: "Записи кандидатов",
          icon: <FiUsers />,
        },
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
      ];
      break;
    case "ROLE_POLYGRAPHOLOGIST":
      navItems = [
        {
          path: "/home",
          label: "Календарь",
          icon: <AiOutlineCalendar />,
        },
        {
          path: "/home-12",
          label: "Мои кандидаты",
          icon: <FiUsers />,
        },
        {
          path: "/home-13",
          label: "Заключения",
          icon: <AiOutlineFileDone />,
        },
      ];
      break;
    default:
      navItems = [];
      break;
  }

  const navigate = (path: string) => {
    setLocation(path);
    if (window.innerWidth < 1024) {
      onToggle();
    }
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div
      className={cn(
        "fixed z-30 inset-y-0 left-0 w-64 transition duration-300 transform bg-white border-r border-neutral-200 lg:static lg:inset-0 flex flex-col rounded-2xl ml-8 mt-4 mr-4 mb-11",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      <div className="flex items-center justify-between h-16 px-3 border-b border-neutral-200 ">
        <div className="flex items-center">
          <span className="text-xl font-semibold text-neutral-500">
            ЕСУПИ 1.0
          </span>
        </div>
        <button onClick={onToggle} className="lg:hidden ">
          <svg
            className="w-6 h-6 text-neutral-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <nav className="mt-5 flex-grow">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              path={item.path}
              label={item.label}
              icon={item.icon}
              isActive={location === item.path}
              onClick={() => navigate(item.path)}
            />
          ))}
        </div>
      </nav>

      {/* Нижняя часть боковой панели */}
      <div className="px-3 py-4 border-t border-neutral-200 mt-auto">
        <div className="space-y-2">
          <a
            onClick={() => navigate("/home")}
            className="group flex items-center px-3 py-2 text-base font-medium rounded-md cursor-pointer text-neutral-500 hover:bg-neutral-100"
          >
            <div className="mr-3 h-6 w-6 text-neutral-400 group-hover:text-neutral-500">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            На главную
          </a>

          <div className="group flex items-center px-3 py-2 text-base font-medium rounded-md text-neutral-500 hover:bg-neutral-100">
            <div className="mr-3 h-6 w-6 text-neutral-400 group-hover:text-neutral-500">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="7" r="4" fill="currentColor" />
                <path
                  d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"
                  fill="currentColor"
                />
              </svg>
            </div>
            {user?.username}
          </div>

          <a
            onClick={handleLogout}
            className="group flex items-center px-3 py-2 text-base font-medium rounded-md cursor-pointer text-neutral-500 hover:bg-neutral-100"
          >
            <div className="mr-3 h-6 w-6 text-neutral-400 group-hover:text-neutral-500">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </div>
            Выйти
          </a>
        </div>
      </div>
    </div>
  );
}
