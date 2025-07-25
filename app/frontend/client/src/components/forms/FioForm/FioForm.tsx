import { useForm } from "react-hook-form";
import { FormData } from "@/shared/types/Form/Form";
import { getFormattedDate } from "@/lib/utils";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "../../ui/select";
import DateInput from "../../ui/date-input";
import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "./shema/shema";

interface FioFormProps {
  isEdit?: boolean;
  event?: CalendarEvent;
  slots?: string[];
  userRoles: string[];
  types: string[];
  entrySubtype: string[];
  setShowAddSlotModal: (value: boolean) => void;
  onSubmit: (data: FormData) => void;
  onCancel: VoidFunction;
}

export const FioForm = ({
  event,
  slots,
  types,
  entrySubtype,
  isEdit = false,
  userRoles,
  setShowAddSlotModal,
  onSubmit,
  onCancel,
}: FioFormProps) => {
  console.log("ev", event);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: event?.title ?? "",
      slotDuration: event?.slotDuration ?? "",
      recordType: event?.recordType ?? "",
      resumeOption: "link",
      commentType: "hr",
    },
  });
  const recordType = watch("recordType");
  const resumeOptions = watch("resumeOption");
  const commentType = watch("commentType");
  const canAddTimeSlot = userRoles.some(
    (role) => role === "ROLE_CURATOR" || role === "ROLE_ADMIN"
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {!isEdit && (
        <>
          <div className="h-[80px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Тип записи *
            </label>
            <div className="relative z-50 ">
              <Select
                {...register("recordType")}
                value={watch("recordType")}
                onValueChange={(value) =>
                  setValue("recordType", value, { shouldValidate: true })
                }
              >
                <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                  <SelectValue placeholder="Выберите тип" />
                </SelectTrigger>
                <SelectContent>
                  {Array.isArray(types) &&
                    types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            {errors.recordType && (
              <p className="mt-0.25 text-sm text-red-500">
                {errors.recordType.message}
              </p>
            )}
          </div>

          {(recordType === "Плановый" ||
            recordType === "Входной" ||
            recordType === "Перевод") && (
            <>
              <div className="mb-1 h-[80px]">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  ФИО *
                </label>
                <input
                  id="fullName"
                  type="text"
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.fullName ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Введите ФИО"
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="mt-0.25 text-xs text-red-500">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="mb-1 h-[70px]">
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Дата рождения*
                </label>
                <DateInput
                  {...register("date")}
                  value={watch("date")}
                  onDateChange={(date) =>
                    setValue("date", getFormattedDate(date), {
                      shouldValidate: true,
                    })
                  }
                />
              </div>
              {/* <div className="mb-1 flex gap-4">
                <div className="w-1/2">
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
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="mt-0.25 text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div className="w-1/2">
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
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="mt-0.25 text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div> */}
              <div className="mb-1 flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Департамент
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Введите департамент"
                    {...register("department")}
                  />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Тип учреждения
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="ГБУ, ПО, РАНО и т.д."
                    {...register("institutionType")}
                  />
                </div>
              </div>
              <div className="mb-1 flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Отдел / управление
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Введите отдел или управление"
                    {...register("division")}
                  />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Должность
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Введите должность"
                    {...register("position")}
                  />
                </div>
              </div>
            </>
          )}

          {recordType === "Входной" && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Загрузите резюме
                </label>

                <div className="flex gap-6 mb-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="link"
                      {...register("resumeOption")}
                      checked={watch("resumeOption") === "link"}
                      onChange={() => setValue("resumeOption", "link")}
                    />
                    <span className="text-sm">Ссылка</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="file"
                      {...register("resumeOption")}
                      checked={watch("resumeOption") === "file"}
                      onChange={() => setValue("resumeOption", "file")}
                    />
                    <span className="text-sm">Файл</span>
                  </label>
                </div>

                {resumeOptions === "link" && (
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ссылка на резюме
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border rounded-md h-[50px]"
                      placeholder="https://hh.ru/..."
                      {...register("resumeLink")}
                    />
                  </div>
                )}

                {resumeOptions === "file" && (
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Загрузить резюме (файл)
                    </label>
                    <input
                      type="file"
                      onChange={(e) =>
                        setValue("resumeFile", e.target.files?.[0] ?? null)
                      }
                      className="w-full px-3 py-2 border rounded-md h-[50px]"
                    />
                  </div>
                )}
              </div>

              <div className="mb-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Комментарий
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={commentType === "hr"}
                      onChange={() =>
                        setValue(
                          "commentType",
                          commentType === "hr" ? undefined : "hr"
                        )
                      }
                    />
                    <span>От HR</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={commentType === "sb"}
                      onChange={() =>
                        setValue(
                          "commentType",
                          commentType === "sb" ? undefined : "sb"
                        )
                      }
                    />
                    <span>От СБ</span>
                  </label>
                </div>
              </div>

              {commentType === "hr" && (
                <div className="mb-4">
                  <textarea
                    {...register("hrComment")}
                    className="w-full px-3 py-2 border rounded-md"
                    rows={3}
                    placeholder="Комментарий от HR"
                  />
                </div>
              )}

              {commentType === "sb" && (
                <div className="mb-4">
                  <textarea
                    {...register("sbComment")}
                    className="w-full px-3 py-2 border rounded-md"
                    rows={3}
                    placeholder="Комментарий от СБ"
                  />
                </div>
              )}
            </>
          )}
        </>
      )}

      <div className="mb-1 h-[70px]">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Время записи*
        </label>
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
          <p className="mt-0.25 text-sm text-red-500">
            {errors.slotDuration.message}
          </p>
        )}
      </div>

      {/* Кнопки */}
      <div className="flex justify-end space-x-3">
        {canAddTimeSlot && (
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
  );
};
