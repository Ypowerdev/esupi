import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { editEvent, selectEvents } from "@/features/calendar/calendarSlice";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { navigate } from "wouter/use-browser-location";
import { Status } from "@/shared/types/Status/Status";
import { FiCheckCircle } from "react-icons/fi";
import { MdErrorOutline, MdWarningAmber } from "react-icons/md";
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

const columns: ITableHeaderColumn[] = [
  { id: "id", label: "#", width: "50px", align: "center" },
  { id: "fullName", label: "ФИО", align: "left" },
  { id: "time", label: "Время опроса", align: "left" },
  { id: "date", label: "Дата опроса", align: "left" },
  { id: "birthDate", label: "Дата рождения", align: "left" },
  { id: "phone", label: "Телефон", align: "left" },
  { id: "status", label: "Статус", align: "left" },
];

export default function IntervieweesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const events = useAppSelector(selectEvents);
  const dispatch = useAppDispatch();

  const filteredEmployees =
    events?.filter((employee: { title: string }) =>
      employee.title.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];
  const statusOptions = [
    {
      value: "completed",
      label: "Отработано полностью",
      icon: <FiCheckCircle className="h-5 w-5 text-green-600" />,
    },
    {
      value: "no-report",
      label: "Не подгружен отчет",
      icon: <MdErrorOutline className="h-5 w-5 text-red-500" />,
    },
    {
      value: "no-decision",
      label: "Нет решения руководства",
      icon: <MdWarningAmber className="h-5 w-5 text-yellow-500" />,
    },
  ];

  const handleStatusChange = (id: string, newStatus: Status) => {
    const currentEvent = events.find(
      (event) => String(event.id) === String(id)
    );
    if (!currentEvent) return;

    dispatch(
      editEvent({
        ...currentEvent,
        status: newStatus,
      })
    );
  };

  return (
    <div className="h-full pr-8 pt-6 w-full">
      <div className="flex justify-between items-center mb-6 mt-5">
        <h1 className="text-2xl font-bold">Опрашиваемые лица</h1>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Input
              placeholder="Поиск ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Список опрашиваемых лиц</CardTitle>
            <CardDescription>
              Всего опрашиваемых лиц: {events?.length || 0}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table className="w-full table-auto border-collapse">
              <TableHeaderCustom columns={columns} />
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
                      {employee.title}
                    </TableCell>
                    <TableCell className="border px-4 py-2 text-sm">
                      {employee.slotDuration}
                    </TableCell>
                    <TableCell className="border px-4 py-2 text-sm">
                      {employee.start
                        ? new Date(employee.start).toLocaleDateString("ru-RU", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                        : "—"}
                    </TableCell>
                    <TableCell className="border px-4 py-2 text-sm">
                      {employee?.extendedProps?.date
                        ? new Date(
                            employee.extendedProps.date
                          ).toLocaleDateString("ru-RU", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                        : "—"}
                    </TableCell>
                    <TableCell className="border px-4 py-2 text-sm">
                      {employee?.extendedProps.phone || "—"}
                    </TableCell>

                    <TableCell className="border px-4 py-2 text-center ">
                      <Select
                        value={employee.status || "completed"}
                        onValueChange={(value) =>
                          handleStatusChange(employee.id, value as Status)
                        }
                      >
                        <SelectTrigger
                          className="w-[70px] flex justify-center border-none focus:ring-0 focus:outline-none px-6"
                          style={{ appearance: "none" }}
                        >
                          {(() => {
                            const selected = statusOptions.find(
                              (s) =>
                                s.value === (employee.status || "completed")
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
                    <TableCell
                      colSpan={5}
                      className="text-center py-4 text-gray-500"
                    >
                      Нет данных
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
