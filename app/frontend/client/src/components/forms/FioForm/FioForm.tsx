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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "../FormLabel";
import { DepartmentNode } from "@/features/departments/departmentsApi";
import { useEffect, useMemo } from "react";

export type TestingTypeValue =
  | "planned"
  | "entry"
  | "transfer"
  | "internal_investigation";

interface TestingType {
  label: string;
  value: TestingTypeValue;
}
interface FioFormProps {
  isEdit?: boolean;
  event?: CalendarEvent;
  slots?: string[];
  slotsForSB?: string[];
  userRoles: string[];
  departments?: DepartmentNode[];
  types: TestingType[];
  entrySubtype: string[];
  setShowAddSlotModal: (value: boolean) => void;
  onSubmit: (data: FormData) => void;
  onCancel: VoidFunction;
}

export const FioForm = ({
  event,
  slots,
  slotsForSB,
  types,
  departments,
  entrySubtype,
  isEdit = false,
  userRoles,
  setShowAddSlotModal,
  onSubmit,
  onCancel,
}: FioFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: event?.title ?? "",
      slotDuration: event?.slotDuration ?? "",
      recordType: event?.recordType ?? "",
      department: event?.department ?? "",
      extendedProps: {
        date: event?.extendedProps?.date ?? "",
        phone: event?.extendedProps?.phone ?? "",
      },
      resumeOption: "link",
      commentType: "hr",
    },
  });

  const recordType = watch("recordType");
  const resumeOptions = watch("resumeOption");
  const commentType = watch("commentType");
  const selectedSlot = watch("slotDuration");
  const depName = watch("department");
  const selectedDepartment = useMemo(
    () =>
      Array.isArray(departments)
        ? departments.find((d) => d.name === depName) ?? null
        : null,
    [departments, depName]
  );
  const institutionOptions = useMemo(
    () =>
      (selectedDepartment?.children ?? []).map((child) => ({
        id: child.id,
        name: child.name,
      })),
    [selectedDepartment]
  );
  useEffect(() => {
    const current = watch("institutionType");
    const exists = institutionOptions.some((o) => o.name === current);
    if (!exists) {
      setValue("institutionType", "");
    }
  }, [institutionOptions, setValue, watch]);
  const canAddTimeSlot = userRoles.some(
    (role) => role === "ROLE_CURATOR" || role === "ROLE_ADMIN"
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="px-4">
      {!isEdit && (
        <>
          <div className="h-[80px]">
            <FormLabel
              isRequired={true}
              isError={errors.recordType}
              htmlFor="recordType"
            >
              Тип записи
            </FormLabel>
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
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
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
        </>
      )}
      {(recordType || isEdit) && (
        <div className="mb-1 h-[80px]">
          <FormLabel
            htmlFor="fullName"
            isRequired={true}
            isError={errors.fullName}
          >
            ФИО
          </FormLabel>
          <Input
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
      )}
      {(recordType === "Плановый" ||
        recordType === "Входной" ||
        recordType === "Перевод" ||
        "Служебное расследование") && (
        <>
          {!isEdit && (
            <>
              <div className="mb-4 h-[70px]">
                <FormLabel
                  htmlFor="date"
                  isRequired={true}
                  isError={errors.extendedProps?.date}
                >
                  Дата рождения
                </FormLabel>
                <DateInput
                  {...register("extendedProps.date")}
                  value={watch("extendedProps.date") ?? ""}
                  onDateChange={(date) =>
                    setValue("extendedProps.date", getFormattedDate(date), {
                      shouldValidate: true,
                    })
                  }
                />
                {errors.extendedProps?.date && (
                  <p className="mt-0.25 text-xs text-red-500">
                    {errors.extendedProps.date.message}
                  </p>
                )}
              </div>
              <div className="h-[70px] mb-2">
                <FormLabel
                  htmlFor="phone"
                  isRequired={true}
                  isError={errors.extendedProps?.phone}
                >
                  Номер телефона
                </FormLabel>
                <Input
                  id="phone"
                  type="text"
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.extendedProps?.phone
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="+7 900 000 00 00"
                  {...register("extendedProps.phone")}
                />
                {errors.extendedProps?.phone && (
                  <p className="mt-0.25 text-xs text-red-500">
                    {errors.extendedProps.phone.message}
                  </p>
                )}
              </div>

              <fieldset className="mb-6 border rounded-md p-4">
                {recordType === "Перевод" && (
                  <legend className="px-2 font-semibold text-gray-700">
                    Текущая позиция
                  </legend>
                )}

                <div className="mb-2 flex gap-4">
                  <div className="w-1/2">
                    <FormLabel htmlFor="department">Департамент</FormLabel>
                    <Select
                      {...register("department")}
                      value={watch("department")}
                      onValueChange={(value) =>
                        setValue("department", value, { shouldValidate: true })
                      }
                    >
                      <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                        <SelectValue placeholder="Выберите департамент" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.isArray(departments) &&
                          departments.map((dep) => (
                            <SelectItem key={dep.id} value={dep.name}>
                              {dep.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="w-1/2">
                    <FormLabel htmlFor="institutionType">
                      Тип учреждениия
                    </FormLabel>
                    <Select
                      {...register("institutionType")}
                      value={watch("institutionType")}
                      onValueChange={(value) =>
                        setValue("institutionType", value, {
                          shouldValidate: true,
                        })
                      }
                      disabled={!selectedDepartment}
                    >
                      <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                        <SelectValue placeholder="Выберите тип учреждения" />
                      </SelectTrigger>
                      <SelectContent>
                        {institutionOptions.length === 0 ? (
                          <div className="px-3 py-2 text-sm text-gray-500">
                            Нет вариантов
                          </div>
                        ) : (
                          institutionOptions.map((opt) => (
                            <SelectItem key={opt.id} value={opt.name}>
                              {opt.name}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mb-2 flex gap-4">
                  <div className="w-1/2">
                    <FormLabel htmlFor="division">Отдел / управление</FormLabel>
                    <input
                      type="text"
                      id="division"
                      className="w-full px-3 py-2 border rounded-md"
                      placeholder="Введите отдел или управление"
                      {...register("division")}
                    />
                  </div>
                  <div className="w-1/2">
                    <FormLabel htmlFor="position">Должность</FormLabel>
                    <input
                      type="text"
                      id="position"
                      className="w-full px-3 py-2 border rounded-md"
                      placeholder="Введите должность"
                      {...register("position")}
                    />
                  </div>
                </div>
              </fieldset>
              {recordType === "Перевод" && (
                <fieldset className="mb-6 border rounded-md p-4">
                  <legend className="px-2 font-semibold text-gray-700">
                    Новая позиция
                  </legend>

                  <div className="mb-2 flex gap-4">
                    <div className="w-1/2">
                      <FormLabel htmlFor="newDepartment">Департамент</FormLabel>
                      <Select
                        {...register("newDepartment")}
                        value={watch("newDepartment")}
                        onValueChange={(value) =>
                          setValue("newDepartment", value, {
                            shouldValidate: true,
                          })
                        }
                      >
                        <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                          <SelectValue placeholder="Выберите департамент" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.isArray(departments) &&
                            departments.map((dep) => (
                              <SelectItem key={dep.id} value={dep.name}>
                                {dep.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-1/2">
                      <FormLabel htmlFor="newInstitutionType">
                        Тип учреждениия
                      </FormLabel>
                      <Select
                        {...register("newInstitutionType")}
                        value={watch("newInstitutionType")}
                        onValueChange={(value) =>
                          setValue("newInstitutionType", value, {
                            shouldValidate: true,
                          })
                        }
                        disabled={!selectedDepartment}
                      >
                        <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
                          <SelectValue placeholder="Выберите тип учреждения" />
                        </SelectTrigger>
                        <SelectContent>
                          {institutionOptions.length === 0 ? (
                            <div className="px-3 py-2 text-sm text-gray-500">
                              Нет вариантов
                            </div>
                          ) : (
                            institutionOptions.map((opt) => (
                              <SelectItem key={opt.id} value={opt.name}>
                                {opt.name}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mb-2 flex gap-4">
                    <div className="w-1/2">
                      <FormLabel htmlFor="newDivision">
                        Отдел / управление
                      </FormLabel>
                      <input
                        type="text"
                        id="newDivision"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Введите отдел или управление"
                        {...register("newDivision")}
                      />
                    </div>
                    <div className="w-1/2">
                      <FormLabel htmlFor="newPosition">Должность</FormLabel>
                      <input
                        type="text"
                        id="newPosition"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Введите должность"
                        {...register("newPosition")}
                      />
                    </div>
                  </div>
                </fieldset>
              )}
            </>
          )}

          {recordType === "Входной" && (
            <>
              <div className="mb-4">
                <FormLabel>Загрузите резюме</FormLabel>

                <div className="flex gap-6 mb-3">
                  <FormLabel className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="link"
                      {...register("resumeOption")}
                      checked={watch("resumeOption") === "link"}
                      onChange={() => setValue("resumeOption", "link")}
                    />
                    <span className="ml-3 text-sm">Ссылка</span>
                  </FormLabel>

                  <FormLabel className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="file"
                      {...register("resumeOption")}
                      checked={watch("resumeOption") === "file"}
                      onChange={() => setValue("resumeOption", "file")}
                    />
                    <span className="text-sm ml-3">Файл</span>
                  </FormLabel>
                </div>

                {resumeOptions === "link" && (
                  <div className="w-full">
                    <FormLabel className="block text-sm font-medium">
                      Ссылка на резюме
                    </FormLabel>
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
                    <FormLabel>Загрузить резюме (файл)</FormLabel>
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
                <FormLabel>Комментарий</FormLabel>
                <div className="flex gap-4">
                  <FormLabel className="flex items-center gap-2">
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
                    <span className="ml-3">От HR</span>
                  </FormLabel>
                  <FormLabel className="flex items-center gap-2">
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
                    <span className="ml-3">От СБ</span>
                  </FormLabel>
                </div>
              </div>

              {commentType === "hr" && (
                <div className="mb-4">
                  <Textarea
                    {...register("hrComment")}
                    className="w-full px-3 py-2 border rounded-md"
                    rows={3}
                    placeholder="Комментарий от HR"
                  />
                </div>
              )}

              {commentType === "sb" && (
                <div className="mb-4">
                  <Textarea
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

      <div className="mb-1 min-h-min">
        <FormLabel isRequired={true} isError={errors.slotDuration}>
          Время записи
        </FormLabel>
        <div
          className={`gap-4 ${
            recordType === "Служебное расследование"
              ? "flex flex-col"
              : "grid grid-cols-2"
          }`}
        >
          {recordType === "Служебное расследование"
            ? Array.isArray(slotsForSB) &&
              slotsForSB.map((slot) => (
                <label
                  key={slot}
                  className={`flex w-full items-center cursor-pointer rounded-md border-2 px-3 py-2
            ${selectedSlot === slot ? "border-green-800" : "border-gray-200"}`}
                >
                  <input
                    type="radio"
                    value={slot}
                    {...register("slotDuration", {
                      required: "Выберите слот",
                    })}
                    checked={selectedSlot === slot}
                    onChange={() =>
                      setValue("slotDuration", slot, { shouldValidate: true })
                    }
                    className="appearance-none mr-2 h-5 w-5 border-2 rounded-full checked:bg-green-800 checked:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                  {slot}
                </label>
              ))
            : Array.isArray(slots) &&
              slots.map((slot) => (
                <label
                  key={slot}
                  className={`flex items-center cursor-pointer rounded-md border-2 px-3 py-2
            ${selectedSlot === slot ? "border-green-800" : "border-gray-200"}`}
                >
                  <input
                    type="radio"
                    value={slot}
                    {...register("slotDuration", { required: "Выберите слот" })}
                    checked={selectedSlot === slot}
                    onChange={() =>
                      setValue("slotDuration", slot, { shouldValidate: true })
                    }
                    className="appearance-none mr-2 h-5 w-5 border-2 rounded-full checked:bg-green-800 checked:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                  {slot}
                </label>
              ))}
        </div>
        {errors.slotDuration && (
          <p className="mt-0.25 text-sm text-red-500">
            {errors.slotDuration.message}
          </p>
        )}
      </div>

      <div className="flex justify-end space-x-3 mt-8">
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
