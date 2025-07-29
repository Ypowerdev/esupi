import { memo, ReactNode } from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/table";

export interface ITableHeaderColumn {
  id: string;
  label: string | ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
}

interface ITableHeaderProps {
  columns: ITableHeaderColumn[];
  headerColor?: string;
  textColor?: string;
  borderColor?: string;
}

export const TableHeaderCustom = memo(
  ({
    columns,
    headerColor = "bg-gray-100",
    textColor = "text-gray-700",
    borderColor = "border-gray-300",
  }: ITableHeaderProps) => {
    return (
      <TableHeader className={`${headerColor}`}>
        <TableRow>
          {columns.map((col) => (
            <TableHead
              key={col.id}
              className={`border ${borderColor} px-4 py-2 text-sm font-semibold ${textColor}`}
              style={{
                textAlign: col.align || "left",
                width: col.width || "auto",
              }}
            >
              {col.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
    );
  }
);
