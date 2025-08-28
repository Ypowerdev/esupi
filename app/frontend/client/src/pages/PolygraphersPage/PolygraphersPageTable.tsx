import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  deletePolygrapher,
  selectSearchTerm,
} from "@/features/polygraphers/polygraphersSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { ECommonFields } from "@/shared/Enums/ECommonFields";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { Polygrapher } from "@/shared/types/Polygrapher/Polygrapher";
import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { MdDelete } from "react-icons/md";

const columns: ITableHeaderColumn[] = [
  {
    id: ECommonFields.ID,
    label: ECommonFields.NUMBER_SIGN,
    align: "center",
    width: "50px",
  },
  { id: ECommonFields.FULL_NAME, label: ElokalesKeys.FULLNAME, align: "left" },
  { id: ECommonFields.PHONE, label: ElokalesKeys.PHONE, align: "left" },
  { id: ECommonFields.EMAIL, label: ElokalesKeys.EMAIL, align: "left" },
  {
    id: ECommonFields.AVAILABILITY,
    label: ElokalesKeys.AVAILABILITY_WITH_NOTE,
    align: "center",
  },
  { id: ECommonFields.ICON, label: ECommonFields.EMPTY, align: "left" },
];

interface PolygraphersPageBodyProps {
  polygraphers: Polygrapher[];
}

export const PolygraphersPageTable = ({polygraphers}: PolygraphersPageBodyProps) => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const dispatch = useAppDispatch();
  const filtered = polygraphers.filter((p) =>
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="overflow-x-auto rounded-md border">
      <Table className="w-full border-collapse">
        <TableHeaderCustom columns={columns} />
        <TableBody>
          {filtered.map((p, idx) => (
            <TableRow key={p.id} className="even:bg-gray-50">
              <TableCell className="border px-4 py-2">{idx + 1}</TableCell>
              <TableCell className="border px-4 py-2">{p.fullName}</TableCell>
              <TableCell className="border px-4 py-2">{p.phone}</TableCell>
              <TableCell className="border px-4 py-2">{p.email}</TableCell>
              <TableCell className="border px-4 py-2">
                {p.schedule.map((s) => `${s.day}: ${s.maxClients}`).join(", ")}
              </TableCell>
              <TableCell className="border px-4 py-2 text-center">
                <Button
                  variant="ghost"
                  onClick={() => dispatch(deletePolygrapher(p.id))}
                >
                  <MdDelete className="h-5 w-5 text-green-800" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {filtered.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-4 text-gray-500">
                {ElokalesKeys.NO_DATA}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
