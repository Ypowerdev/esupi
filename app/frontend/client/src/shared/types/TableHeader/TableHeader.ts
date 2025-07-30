import { ReactNode } from "react";

export interface ITableHeaderColumn {
  id: string;
  label: string | ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
}
