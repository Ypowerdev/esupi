import { Modal } from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import DateInput from "@/components/ui/date-input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  addAllowedSlot,
  deleteHrSpecialist,
  HrSpecialist,
  selectHrSearchTerm,
  selectHrSpecialists,
} from "@/features/hrSpecialists/hrSpecialistsSlice";

import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { getFormattedDate, getInitials } from "@/lib/utils";

import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MdDelete } from "react-icons/md";

const columns: ITableHeaderColumn[] = [
  { id: "id", label: "#", align: "center", width: "50px" },
  { id: "name", label: "ФИО", align: "left" },
  { id: "phone", label: "Телефон", align: "left" },
  { id: "email", label: "Email", align: "left" },
  { id: "allowedSlots", label: "Доп. слоты", align: "left" },
  { id: "actions", label: "", align: "center" },
];
interface FormValues {
  date: string;
  slotDuration: string;
}

export const HrSpecialistsPageTable = () => {
  const hrSpecialists = useAppSelector(selectHrSpecialists);
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const dispatch = useAppDispatch();
  const filtered = hrSpecialists.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const [selectedHr, setSelectedHr] = useState<HrSpecialist | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(["16:00-20:00"]);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      date: "",
      slotDuration: "",
    },
  });
  const onSubmit = (data: FormValues) => {
    if (!selectedHr) return;

    if (!data.date || !data.slotDuration) return;

    dispatch(
      addAllowedSlot({
        hrId: selectedHr.id,
        date: data.date,
        slot: [data.slotDuration],
      })
    );

    setIsModalOpen(false);
    reset();
  };

  return (
    <div className="overflow-x-auto rounded-md border">
      <Table className="w-full border-collapse">
        <TableHeaderCustom columns={columns} />
        <TableBody>
          {filtered.map((hr, idx) => (
            <TableRow
              key={hr.id}
              className="even:bg-gray-50 cursor-pointer"
              onClick={() => {
                setSelectedHr(hr);
                setIsModalOpen(true);
              }}
            >
              <TableCell className="border px-4 py-2">{idx + 1}</TableCell>
              <TableCell className="border px-4 py-2">{hr.name}</TableCell>
              <TableCell className="border px-4 py-2">{hr.phone}</TableCell>
              <TableCell className="border px-4 py-2">{hr.email}</TableCell>
              <TableCell className="border px-4 py-2">
                {Object.entries(hr.allowedSlots).map(([date, slots]) => (
                  <div key={date}>
                    <strong>{date}:</strong> {slots.join(", ")}
                  </div>
                ))}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(deleteHrSpecialist(hr.id));
                  }}
                >
                  <MdDelete className="h-5 w-5 text-red-600" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {isModalOpen && selectedHr && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Добавить слот для ${getInitials(selectedHr.name)}`}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-2">
            <div>
              <Label className="text-gray-700">Слот</Label>
              <div className="relative z-50 ">
                <Select
                  {...register("slotDuration")}
                  value={watch("slotDuration")}
                  onValueChange={(value) =>
                    setValue("slotDuration", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                    <SelectValue placeholder="Выберите слот" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.isArray(slot) &&
                      slot.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>{" "}
            <div className="mb-1 h-[70px] ">
              <Label className="text-gray-700 " htmlFor="date">
                Дата
              </Label>

              <DateInput
                {...register("date")}
                value={watch("date") ?? ""}
                onDateChange={(date) =>
                  setValue("date", getFormattedDate(date), {
                    shouldValidate: true,
                  })
                }
              />
            </div>
            <div className="flex justify-end space-x-3 mt-8">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-700"
              >
                Сохранить
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
