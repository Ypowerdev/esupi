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
import { useEffect, useMemo } from "react";
import { DepartmentNode } from "@/shared/types/Department/Department";
import { ExaminationTypes } from "@/shared/types/ExaminationTypes/ExaminationTypes";
import { useState } from "react";
export interface Slot {
  id: number;
  title: string; // то, что показываем пользователю ("09:00-13:00")
  defaultOn: boolean;
}
interface FioFormProps {
  isEdit?: boolean;
  event?: CalendarEvent;
  slots?: Slot[];
  slotsForSB?: Slot[];
  isHasAdlSlot?: boolean,
  isWaiting?: boolean,
  userRoles: string[];
  departments?: DepartmentNode[];
  types: ExaminationTypes[];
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
  isHasAdlSlot,
  isWaiting,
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
      date: event?.start ? getFormattedDate(event.start) : "",
      slotDuration: event?.slotDuration ?? "",
      recordType: event?.recordType ?? "",
      department: event?.department ?? "",
      extendedProps: {
        birthDate: event?.extendedProps?.birthDate ?? "",
        phone: event?.extendedProps?.phone ?? "",
      },
      resumeOption: "link",
      commentType: "hr",
    },
  });

  const recordType = watch("recordType");
  const resumeOptions = watch("resumeOption");
  const selectedSlot = watch("slotDuration");
  const depName = watch("department");
  const depId = watch("department");
  const [isWaitingState, setWaitingState] = useState(isWaiting)


  const visibleSlots = useMemo(
    () => (Array.isArray(slots) ? slots.filter((s) => s.defaultOn) : []),
    [slots]
  );

  // Запрос слота на 16:00
  function requestAdditionalSlot(){
    console.log(slots)
    // fetch
    setWaitingState(true);
  }

  // если выбранный слот скрыт — сбросим выбор
  useEffect(() => {
    if (!visibleSlots.some((s) => String(s.id) === selectedSlot)) {
      setValue("slotDuration", "", { shouldValidate: true });
    }
  }, [visibleSlots, selectedSlot, setValue]);
  const selectedDepartment = useMemo(
    () =>
      Array.isArray(departments)
        ? departments.find((d) => String(d.id) === depId) ?? null
        : null,
    [departments, depId]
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
                      <SelectItem key={type.id} value={String(type.id)}>
                        {type.title}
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
      {(recordType === "1" ||
        recordType === "2" ||
        recordType === "3" ||
        "4") && (
        <>
          {recordType && !isEdit && (
            <>
              <div className="mb-4 h-[70px]">
                <FormLabel
                  htmlFor="date"
                  isRequired={true}
                  isError={errors.extendedProps?.birthDate}
                >
                  Дата рождения
                </FormLabel>
                <DateInput
                  {...register("extendedProps.birthDate")}
                  value={watch("extendedProps.birthDate") ?? ""}
                  hasError={
                    errors.extendedProps?.birthDate?.message !== undefined &&
                    errors.extendedProps?.birthDate?.message !== ""
                  }
                  onDateChange={(date) =>
                    setValue(
                      "extendedProps.birthDate",
                      getFormattedDate(date),
                      {
                        shouldValidate: true,
                      }
                    )
                  }
                />
                {errors.extendedProps?.birthDate && (
                  <p className="mt-0.25 text-xs text-red-500">
                    {errors.extendedProps.birthDate.message}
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
              <div className="h-[70px] mb-4">
                <FormLabel
                  htmlFor="email"
                  isRequired={false}
                  isError={errors.email}
                >
                  Email
                </FormLabel>
                <Input
                  id="email"
                  type="email"
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="example@mail.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-0.25 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <fieldset className="mb-4 border rounded-md p-4">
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
                        setValue("department", value, {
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
                            <SelectItem key={dep.id} value={String(dep.id)}>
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
                            <SelectItem key={opt.id} value={String(opt.id)}>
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
              {recordType === "3" && (
                <fieldset className="mb-2 border rounded-md p-4">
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
                              <SelectItem key={dep.id} value={String(dep.id)}>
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
                              <SelectItem key={opt.id} value={String(opt.id)}>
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

          {recordType === "2" && (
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
                      className={`w-full px-3 py-2 rounded-md h-[50px] ${
                        errors.resumeLink ? "border-red-500" : "border"
                      }`}
                      placeholder="https://hh.ru/..."
                      {...register("resumeLink")}
                    />
                    {errors.resumeLink && (
                      <p className="mt-0.25 text-xs text-red-500">
                        {errors.resumeLink.message}
                      </p>
                    )}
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
                      className={`w-full px-3 py-2 rounded-md h-[50px] ${
                        errors.resumeFile ? "border-red-500" : "border"
                      }`}
                    />
                    {errors.resumeFile && (
                      <p className="mt-0.25 text-xs text-red-500">
                        {errors.resumeFile.message}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="mb-2">
                <FormLabel>Комментарий</FormLabel>
              </div>

              <div className="mb-4">
                <Textarea
                  {...register("comment")}
                  className="w-full px-3 py-2 border rounded-md max-h-[200px]"
                  rows={3}
                  placeholder="Комментарий"
                />
              </div>
            </>
          )}
        </>
      )}
      {isEdit && (
        <div className="mb-2 min-h-min">
          <FormLabel isRequired={true} isError={errors.slotDuration}>
            Дата записи
          </FormLabel>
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
      )}
      <div className="mb-1 min-h-min">
        <FormLabel isRequired={true} isError={errors.slotDuration}>
          Время записи
        </FormLabel>
        <div
          className={`gap-4 ${
            recordType === "4" ? "flex flex-col" : "grid grid-cols-2"
          }`}
        >
          {recordType === "4"
            ? Array.isArray(slotsForSB) &&
              slotsForSB.map((slot) => (
                <label
                  key={slot.id}
                  className={`flex w-full items-center cursor-pointer rounded-md border-2 px-3 py-2
                ${
                  selectedSlot === String(slot.id)
                    ? "border-green-800"
                    : "border-gray-200"
                }`}
                >
                  <input
                    type="radio"
                    value={slot.id}
                    {...register("slotDuration", {
                      required: "Выберите слот",
                    })}
                    checked={selectedSlot === String(slot.id)}
                    onChange={() =>
                      setValue("slotDuration", String(slot.id), {
                        shouldValidate: true,
                      })
                    }
                    className="appearance-none mr-2 h-5 w-5 border-2 rounded-full checked:bg-green-800 checked:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                  {slot.title}
                </label>
              )
            )
            : Array.isArray(visibleSlots) &&
              visibleSlots.map((slot) => (
                <label
                  key={slot.id}
                  className={`flex items-center cursor-pointer rounded-md border-2 px-3 py-2
            ${
              selectedSlot === String(slot.id)
                ? "border-green-800"
                : "border-gray-200"
            }`}
                >
                  <input
                    type="radio"
                    value={slot.id}
                    {...register("slotDuration", { required: "Выберите слот" })}
                    checked={selectedSlot === String(slot.id)}
                    onChange={() =>
                      setValue("slotDuration", String(slot.id), {
                        shouldValidate: true,
                      })
                    }
                    className="appearance-none mr-2 h-5 w-5 border-2 rounded-full checked:bg-green-800 checked:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                  {slot.title}
                </label>
              ))
            }
        </div>
        {errors.slotDuration && (
          <p className="mt-0.25 text-sm text-red-500">
            {errors.slotDuration.message}
          </p>
        )}
      </div>

      <div className="flex justify-end space-x-3 mt-8">
        {canAddTimeSlot && (
          // <>
          //   <button
          //     type="button"
          //     onClick={() => setShowAddSlotModal(true)}
          //     className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          //   >
          //     Добавить слот
          //   </button>
          // </>
          <button
            type="button"
            onClick={() => requestAdditionalSlot()}
            disabled = { isWaitingState }
            className={`px-4 py-2 mr-auto text-sm font-medium duration-100 rounded-md hover:bg-gray-200 
              ${isWaitingState 
                ? ' text-gray-400 bg-yellow-600/20 hover:bg-yellow-600/20' 
                : 'text-gray-700 bg-gray-100 hover:bg-gray-200'}`
            }
          >
            { isWaitingState 
            ? 'В ожидании ответа по слоту' 
            : 'Запросить слот на 16:00' }
          </button>
        )}
        <button
          type="button"
          onClick={ onCancel }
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
