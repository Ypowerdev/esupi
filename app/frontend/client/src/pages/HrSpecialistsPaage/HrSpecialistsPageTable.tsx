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
  deleteSlotHrSpecialist,
  editHrSpecialist,
  HrSpecialist,
  selectHrSearchTerm,
  selectHrSpecialists,
} from "@/features/hrSpecialists/hrSpecialistsSlice";

import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { getFormattedDate, getInitials } from "@/lib/utils";

import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdDelete } from "react-icons/md";
import { useGetHrQuery } from "@/features/hrSpecialists/hrSpecialistsApi";

const columns: ITableHeaderColumn[] = [
  { id: "id", label: "#", align: "center", width: "50px" },
  { id: "name", label: "ФИО", align: "left" },
  { id: "department", label: "Департамент", align: "left" },
  {
    id: "sub_organization",
    label: "Подведомственная организация",
    align: "left",
  },
  { id: "phone", label: "Телефон", align: "left" },
  { id: "email", label: "Email", align: "left" },
  // { id: "allowedSlots", label: "Доп. слоты", align: "left" },
  { id: "actions", label: "", align: "center" },
];
interface FormValues {
  date: string;
  slotDuration: string;
}
type ModalState = {
  isOpen: boolean;
  mode: "add" | "edit";
  date?: string;
  hrId?: number;
};
export const HrSpecialistsPageTable = () => {
  const { data: hrSpecialistsResponse, isLoading } = useGetHrQuery();
  const hrSpecialists = hrSpecialistsResponse?.data || [];
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const dispatch = useAppDispatch();
  const filtered = hrSpecialists.filter((p) =>
    p?.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const [selectedHr, setSelectedHr] = useState<HrSpecialist | null>(null);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    mode: "add",
  });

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

    if (modal.mode === "add") {
      dispatch(
        addAllowedSlot({
          hrId: selectedHr.id,
          date: data.date,
          slot: [data.slotDuration],
        })
      );
    }
    if (modal.mode === "edit") {
      const updatedSlots = { ...selectedHr.allowedSlots };
      console.log("up", updatedSlots);
      if (modal.date && modal.date !== data.date) {
        delete updatedSlots[modal.date];
      }

      updatedSlots[data.date] = [data.slotDuration];

      dispatch(
        editHrSpecialist({
          id: selectedHr.id,
          allowedSlots: updatedSlots,
        })
      );
    }

    setModal({ isOpen: false, mode: "add" });
    reset();
  };

  useEffect(() => {
    if (modal.mode === "edit" && modal.date) {
      setValue("date", modal.date);
      const slotsForDate = selectedHr?.allowedSlots[modal.date] || [];
      setValue("slotDuration", slotsForDate[0] || "");
    } else {
      reset();
    }
  }, [modal, selectedHr, setValue, reset]);
  const deleteSlot = () => {
    if (!modal.date || !modal.hrId) return;
    dispatch(
      deleteSlotHrSpecialist({
        id: modal.hrId,
        date: modal.date,
      })
    );
    setModal((prev) => ({ ...prev, isOpen: false }));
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
              // onClick={() => {
              //   setSelectedHr(hr);
              //   setModal({ isOpen: true, mode: "add" });
              // }}
            >
              <TableCell className="border px-4 py-2">{hr.id}</TableCell>
              <TableCell className="border px-4 py-2">{hr?.fullName}</TableCell>
              <TableCell className="border px-4 py-2">
                {hr?.department.name}
              </TableCell>
              <TableCell className="border px-4 py-2">--</TableCell>{" "}
              <TableCell className="border px-4 py-2">
                {hr?.phone ?? "--"}
              </TableCell>
              <TableCell className="border px-4 py-2">{hr.email}</TableCell>
              {/* <TableCell className="border px-4 py-2"> 
                {Object.entries(hr?.allowedSlots).map(([date, slots]) => (
                  <div key={date}>
                    <strong
                      className="leading-5 hover:text-green-800"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHr(hr);
                        setModal({
                          isOpen: true,
                          mode: "edit",
                          date,
                          hrId: hr.id,
                        });
                      }}
                    >
                      {date}:
                    </strong>
                    {slots.join(", ")}
                  </div>
                ))}
              </TableCell>*/}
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
      {modal.isOpen && selectedHr && (
        <Modal
          isOpen={modal.isOpen}
          onClose={() => setModal((prev) => ({ ...prev, isOpen: false }))}
          title={
            modal.mode === "edit"
              ? `Редактировать слот для ${getInitials(selectedHr.fullname)}`
              : `Добавить слот для ${getInitials(selectedHr.fullname)}`
          }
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
            </div>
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
              {modal.mode === "edit" && (
                <button
                  type="button"
                  onClick={deleteSlot}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Удалить
                </button>
              )}
              <button
                type="button"
                onClick={() => setModal((prev) => ({ ...prev, isOpen: false }))}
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
