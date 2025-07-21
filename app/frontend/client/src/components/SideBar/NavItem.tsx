import React from "react";
import { cn } from "@/lib/utils";
import { INavItemProps } from "@/shared/types/NavItem/NavItem";

export const NavItem = ({
  path,
  label,
  icon,
  isActive,
  onClick,
}: INavItemProps) => (
  <a
    onClick={onClick}
    className={cn(
      "group flex items-center px-4 py-2 text-base font-medium cursor-pointer",
      isActive
        ? "bg-green-800 text-white"
        : "text-neutral-500 hover:bg-neutral-100"
    )}
  >
    <span
      className={cn(
        "mr-3 text-xl",
        isActive ? "text-white" : "text-neutral-500"
      )}
    >
      {icon}
    </span>
    {label}
  </a>
);
