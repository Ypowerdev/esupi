import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { navigate } from "wouter/use-browser-location";
import { Status } from "@/shared/types/Status/Status";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  MdErrorOutline,
  MdWarningAmber,
  MdCalendarMonth,
} from "react-icons/md";
import { BiSolidError } from "react-icons/bi";
import { FiCheckCircle } from "react-icons/fi";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { formatDateOrDash, getInitials } from "@/lib/utils";
import { ECommonFields } from "@/shared/Enums/ECommonFields";
import { useAuth } from "@/hooks/use-auth";
import { Employee } from "@/features/interviewees/IntervieweesApi";

const columns: ITableHeaderColumn[] = [
  {
    id: ECommonFields.ID,
    label: ECommonFields.NUMBER_SIGN,
    width: "50px",
    align: "center",
  },
  { id: ECommonFields.FULL_NAME, label: ElokalesKeys.FULLNAME, align: "left" },
  { id: ECommonFields.TIME, label: ElokalesKeys.TIME, align: "left" },
  { id: ECommonFields.DATE, label: ElokalesKeys.DATE, align: "left" },
  // {
  //   id: ECommonFields.BIRTH_DATE,
  //   label: ElokalesKeys.BIRTH_DATE,
  //   align: "left",
  // },
  { id: ECommonFields.PHONE, label: ElokalesKeys.PHONE, align: "left" },
  {
    id: ECommonFields.HR_SPECIALIST,
    label: ElokalesKeys.HR_SPECIALIST,
    align: "left",
  },
  {
    id: ECommonFields.POLYGRAPHOLOG,
    label: ElokalesKeys.POLYGRAPHOLOG,
    align: "left",
  },
  { id: ECommonFields.STATUS, label: ElokalesKeys.STATUS, align: "left" },
];

const statusOptions = [
  {
    value: ECommonFields.CANCELED,
    label: ElokalesKeys.STATUS_CANCELED,
    icon: <BiSolidError className="h-5 w-5 text-red-500" />,
  },
  {
    value: ECommonFields.SCHEDULED,
    label: ElokalesKeys.STATUS_SCHEDULED,
    icon: <MdCalendarMonth className="h-5 w-5 text-gray-500" />,
  },
  {
    value: ECommonFields.NO_DECISION,
    label: ElokalesKeys.STATUS_NO_DECISION,
    icon: <MdWarningAmber className="h-5 w-5 text-yellow-500" />,
  },
  {
    value: ECommonFields.NO_REPORT,
    label: ElokalesKeys.STATUS_NO_REPORT,
    icon: <MdErrorOutline className="h-5 w-5 text-red-500" />,
  },
  {
    value: ECommonFields.COMPLETED,
    label: ElokalesKeys.STATUS_COMPLETED,
    icon: <FiCheckCircle className="h-5 w-5 text-green-600" />,
  },
];

export const IntervieweesPageTable = ({
  filteredEmployees,
  onChangeStatus,
}: {
  filteredEmployees: Employee[];
  onChangeStatus: (id: string, status: Status) => void;
}) => {
  const { user } = useAuth();

  const handleStatusChange = (id: string, newStatus: Status) => {
    onChangeStatus(id, newStatus);
  };

  const isPrivileged =
    user?.username === "admin" || user?.username === "curator";

  const hiddenForNonPriv = [
    ECommonFields.HR_SPECIALIST,
    ECommonFields.POLYGRAPHOLOG,
  ];

  const columnsToUse: ITableHeaderColumn[] = isPrivileged
    ? columns
    : columns.filter(
        (col) => !hiddenForNonPriv.includes(col.id as ECommonFields)
      );

  return (
    <div className="overflow-x-auto rounded-md border">
      <Table className="w-full table-auto border-collapse">
        <TableHeaderCustom columns={columnsToUse} />
        <TableBody>
          {filteredEmployees.map((employee, idx) => (
            <TableRow
              onClick={() => navigate(`/interviewees/${employee.id}`)}
              key={employee.id}
              className="even:bg-gray-50"
            >
              <TableCell className="border px-4 py-2 text-sm">
                {idx + 1}
              </TableCell>
              <TableCell className="border px-4 py-2 text-sm">
                {employee.fullName}
              </TableCell>
              <TableCell className="border px-4 py-2 text-sm">
                {employee.time}
              </TableCell>
              <TableCell className="border px-4 py-2 text-sm">
                {employee.examination_date}
              </TableCell>
              {/* <TableCell className="border px-4 py-2 text-sm">
                {formatDateOrDash(employee?.extendedProps?.date)}
              </TableCell> */}
              <TableCell className="border px-4 py-2 text-sm">
                {employee.phone || "—"}
              </TableCell>
              {isPrivileged && (
                <TableCell className="border px-4 py-2 text-sm">
                  {getInitials(employee.hrFullName ?? "")}
                </TableCell>
              )}
              {isPrivileged && (
                <TableCell className="border px-4 py-2 text-sm">
                  {getInitials(employee.polygraphistFullName ?? "")}
                </TableCell>
              )}

              <TableCell className="border px-4 py-2 text-center ">
                <Select
                  value={employee.status || "no-decision"}
                  onValueChange={(value) =>
                    handleStatusChange(String(employee.id), value as Status)
                  }
                >
                  <SelectTrigger
                    className="w-[70px] flex justify-center border-none focus:ring-0 focus:outline-none px-6"
                    style={{ appearance: "none" }}
                  >
                    {(() => {
                      const selected = statusOptions.find(
                        (s) => s.value === (employee.status || "no-decision")
                      );
                      return (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center justify-center w-full cursor-pointer ">
                              {selected?.icon}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="top" align="center">
                            {selected?.label}
                          </TooltipContent>
                        </Tooltip>
                      );
                    })()}
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <span>{option.label}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
          {filteredEmployees.length === 0 && (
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
