import { Modal } from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetDepartmentsQuery } from "@/features/departments/departmentsApi";
import {
  addHrSpecialist,
  selectHrSearchTerm,
  selectHrSpecialists,
  setSearchTerm,
} from "@/features/hrSpecialists/hrSpecialistsSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

interface HrFormData {
  name: string;
  phone: string;
  email: string;
  department: string;
  institutionType: string;
}
export const HrSpecialistsPageHeader = () => {
  const hrSpecialists = useAppSelector(selectHrSpecialists);
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();
  const { data: departments, error, refetch } = useGetDepartmentsQuery();

  const { register, handleSubmit, reset, watch, setValue } =
    useForm<HrFormData>();

  const onSubmit = (data: HrFormData) => {
    dispatch(
      addHrSpecialist({
        id: hrSpecialists.length + 1,
        ...data,
        allowedSlots: {},
      })
    );
    reset();
    setIsModalOpen(false);
  };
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

  return (
    <div className="flex justify-between items-center mb-6 mt-5">
      <h1 className="text-2xl font-bold">HR-специалисты</h1>
      <div className="flex gap-3">
        <Input
          placeholder="Поиск"
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="max-w-sm"
        />
        <Button onClick={() => setIsModalOpen(true)}>Добавить HR</Button>
      </div>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Добавить HR"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label>ФИО</Label>
              <Input {...register("name")} placeholder="Введите ФИО" required />
            </div>
            <div>
              <Label>Телефон</Label>
              <Input {...register("phone")} placeholder="+7..." required />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                {...register("email")}
                placeholder="example@mail.com"
                required
              />
            </div>
            <fieldset className="mb-6 border rounded-md p-4">
              {" "}
              <div className="mb-2 flex gap-4">
                <div className="w-1/2">
                  <Label htmlFor="department">Департамент</Label>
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
                  <Label htmlFor="institutionType">Тип учреждениия</Label>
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
            </fieldset>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
              >
                Отмена
              </Button>
              <Button type="submit">Сохранить</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
