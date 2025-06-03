import React from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

interface NavItemProps {
  path: string;
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

const NavItem = ({ path, icon, label, isActive, onClick }: NavItemProps) => (
  <a
    onClick={onClick}
    className={cn(
      "group flex items-center px-3 py-2 text-base font-medium rounded-md cursor-pointer",
      isActive
        ? "bg-primary text-white"
        : "text-neutral-500 hover:bg-neutral-100",
    )}
  >
    <div
      className={cn(
        "mr-3 h-6 w-6",
        isActive
          ? "text-white"
          : "text-neutral-400 group-hover:text-neutral-500",
      )}
    >
      {icon}
    </div>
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
  const userRole = user ? user.roles.filter(role => role !== "ROLE_USER")[0] : "";  

  let navItems: NavItemProps[] = [];

  switch (userRole) {
    case 'ROLE_ADMIN':
      navItems = [
        {
          path: "/home",
          label: "Админ СайдБар",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 9H16C17.6569 9 19 10.3431 19 12V16C19 17.6569 17.6569 19 16 19H8C6.34315 19 5 17.6569 5 16V12C5 10.3431 6.34315 9 8 9H9M15 9V6C15 4.34315 13.6569 3 12 3C10.3431 3 9 4.34315 9 6V9M15 9H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ),
        },
      ]
      break;
    case 'ROLE_HR':
      navItems = [
        {
          path: "/home",
          label: "HR СайдБар",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="2"/>
              <path d="M5 21V19C5 16.7909 6.79086 15 9 15H15C17.2091 15 19 16.7909 19 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ),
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
        "fixed z-30 inset-y-0 left-0 w-64 transition duration-300 transform bg-white border-r border-neutral-200 lg:static lg:inset-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-neutral-200">
        <div className="flex items-center">
          <span className="ml-2 text-xl font-semibold text-neutral-500">
            PolyGraf System
          </span>
        </div>
        <button onClick={onToggle} className="lg:hidden">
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
      <nav className="mt-5 px-3 flex-grow">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              path={item.path}
              icon={item.icon}
              label={item.label}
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
