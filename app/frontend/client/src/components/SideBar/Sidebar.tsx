import React from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { NavItem } from "./NavItem";
import { navItemsByRole } from "./NavItemsByRole";
import { INavItemProps } from "@/shared/types/NavItem/NavItem";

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

  let navItems: INavItemProps[] = [];

  switch (userRole) {
    case "ROLE_ADMIN":
      navItems = navItemsByRole.ROLE_ADMIN;
      break;
    case "ROLE_HR":
      navItems = navItemsByRole.ROLE_HR;
      break;
    case "ROLE_CURATOR":
      navItems = navItemsByRole.ROLE_CURATOR;
      break;
    case "ROLE_POLYGRAPHOLOGIST":
      navItems = navItemsByRole.ROLE_POLYGRAPHOLOGIST;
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
