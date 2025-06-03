import { useForm } from "react-hook-form";
import { CalendarEvent, FormData } from "@/types";
import { getFormattedTime } from "@/lib/utils";
import { Select, SelectTrigger, SelectContent, SelectValue, SelectItem } from "../ui/select";
import { useRef } from "react";

interface FioFormProps {
  event?: CalendarEvent;
  slots?: string[];
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

export const FioForm = ({ event, slots, onSubmit, onCancel }: FioFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      lastName: event?.title.split(' ')[0] ?? '',
      firstName: event?.title.split(' ')[1] ?? '',
      middleName: event?.title.split(' ')[2] ?? '',
      slotDuration: event?.slotDuration ?? '',
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-4">
        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
          Фамилия*
        </label>
        <input
          id="lastName"
          type="text"
          className={`w-full px-3 py-2 border rounded-md ${errors.lastName ? "border-red-500" : "border-gray-300"}`}
          placeholder="Введите фамилию"
          {...register("lastName", { required: "Это поле обязательно" })}
        />
        {errors.lastName && (
          <p className="mt-1 text-sm text-red-500">{errors.lastName.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
          Имя*
        </label>
        <input
          id="firstName"
          type="text"
          className={`w-full px-3 py-2 border rounded-md ${errors.firstName ? "border-red-500" : "border-gray-300"}`}
          placeholder="Введите имя"
          {...register("firstName", { required: "Это поле обязательно" })}
        />
        {errors.firstName && (
          <p className="mt-1 text-sm text-red-500">{errors.firstName.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="middleName" className="block text-sm font-medium text-gray-700 mb-1">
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

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Время записи*
        </label>
        <Select
          {...register("slotDuration", { required: "Это поле обязательно" })}
          onValueChange={(value) => setValue('slotDuration', value)}
        >
          <SelectTrigger className="w-full px-3 py-2 border border-gray-300 rounded-md">
            <SelectValue placeholder="Выберите слот" />
          </SelectTrigger>
          <SelectContent>
            {Array.isArray(slots) && slots.map((slot) => (
              <SelectItem key={slot} value={slot}>
                {slot}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.slotDuration && (
          <p className="mt-1 text-sm text-red-500">{errors.slotDuration.message}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Отмена
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Записаться
        </button>
      </div>
    </form>
  );
};