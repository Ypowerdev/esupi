import { useForm } from "react-hook-form";
import { useState } from "react";
import { AddSlotFormData, FormData } from "@/shared/types/Form/Form";
import { getFormattedDate } from "@/lib/utils";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "../ui/select";
import DateInput from "../ui/date-input";
import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import { Modal } from "../Modal/Modal";

export type Specialist = {
  id: string;
  name: string;
};

const specialists: Specialist[] = [
  { id: "1", name: "test" },
  { id: "2", name: "test2" },
  { id: "3", name: "test3" },
];

interface FioFormProps {
  isEdit?: boolean;
  event?: CalendarEvent;
  slots?: string[];
  userRoles: string[];
  currentClickDay: string;
  onSubmit: (data: FormData) => void;
  onCancel: VoidFunction;
}

export const FioForm = ({
  event,
  slots,
  isEdit = false,
  userRoles,
  currentClickDay,
  onSubmit,
  onCancel,
}: FioFormProps) => {
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      lastName: event?.title.split(" ")[0] ?? "",
      firstName: event?.title.split(" ")[1] ?? "",
      middleName: event?.title.split(" ")[2] ?? "",
      slotDuration: event?.slotDuration ?? "",
    },
  });

  const {
    formState: { errors: errorsSlotform },
    ...slotForm
  } = useForm<AddSlotFormData>({
    defaultValues: {
      id: "",
      currentClickDay: currentClickDay,
    },
  });

  const hasCuratorRole = userRoles.includes("ROLE_CURATOR");
  const hasAdminRole = userRoles.includes("ROLE_ADMIN");

  const handleSlotSubmit = () => {
    console.log(slotForm.getValues());
    errorsSlotform && setShowAddSlotModal(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        {!isEdit && (
          <>
            <div className="mb-4">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Фамилия*
              </label>
              <input
                id="lastName"
                type="text"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.lastName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Введите фамилию"
                {...register("lastName", { required: "Это поле обязательно" })}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Имя*
              </label>
              <input
                id="firstName"
                type="text"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.firstName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Введите имя"
                {...register("firstName", { required: "Это поле обязательно" })}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="middleName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Отчество
              </label>
              <input
                id="middleName"
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Введите отчество"
                {...register("middleName")}
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700 mb-1 "
              >
                Дата рождения*
              </label>
              <DateInput
                {...register("date", { required: "Это поле обязательно" })}
                value={watch("date")}
                onDateChange={(date) =>
                  setValue("date", getFormattedDate(date))
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email*
              </label>
              <input
                id="email"
                type="text"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Введите email"
                {...register("email", { required: "Это поле обязательно" })}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Номер телефона*
              </label>
              <input
                id="phone"
                type="text"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Введите номер телефона"
                {...register("phone", { required: "Это поле обязательно" })}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Время записи*
          </label>
          <div className="relative z-50 ">
            <Select
              {...register("slotDuration", {
                required: "Это поле обязательно",
              })}
              value={watch("slotDuration")}
              onValueChange={(value) => setValue("slotDuration", value)}
            >
              <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                <SelectValue placeholder="Выберите слот" />
              </SelectTrigger>
              <SelectContent>
                {Array.isArray(slots) &&
                  slots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {errors.slotDuration && (
            <p className="mt-1 text-sm text-red-500">
              {errors.slotDuration.message}
            </p>
          )}
        </div>

        <div className="flex justify-end space-x-3">
          {(hasAdminRole || hasCuratorRole) && (
            <>
              <button
                type="button"
                onClick={() => setShowAddSlotModal(true)}
                className="px-4 py-2 mr-auto text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Добавить слот
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Отмена
          </button>

          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-green-800 rounded-md hover:bg-green-700"
          >
            Записать
          </button>
        </div>
      </form>

      <Modal
        isOpen={showAddSlotModal}
        onClose={() => setShowAddSlotModal(false)}
        title="Открыть скрытый слот"
      >
        <form onSubmit={handleSlotSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Выберите специалиста
            </label>
            <div className="relative z-50 ">
              <Select
                {...slotForm.register("id", {
                  required: "Это поле обязательно",
                })}
                value={slotForm.watch("id")}
                onValueChange={(value) => slotForm.setValue("id", value)}
              >
                <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                  <SelectValue placeholder="Выберите специалиста" />
                </SelectTrigger>
                <SelectContent>
                  {Array.isArray(specialists) &&
                    specialists.map((specialist) => (
                      <SelectItem key={specialist.id} value={specialist.id}>
                        {specialist.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            {errorsSlotform.id && (
              <p className="mt-1 text-sm text-red-500">
                {errorsSlotform.id.message}
              </p>
            )}
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setShowAddSlotModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-green-800 rounded-md hover:bg-green-700"
            >
              Добавить
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};
