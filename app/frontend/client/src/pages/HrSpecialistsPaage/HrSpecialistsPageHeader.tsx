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
import { useCreateHrMutation } from "@/features/hrSpecialists/hrSpecialistsApi";
import { selectHrSearchTerm } from "@/features/hrSpecialists/hrSpecialistsSlice";
import { useAppSelector } from "@/hooks/hooks";
import { toast } from "@/hooks/use-toast";
import { ECommonFields } from "@/shared/Enums/ECommonFields";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { HRSpecialistForm } from "@/shared/types/HrSpecialist/HrSpecialist";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

export const HrSpecialistsPageHeader = () => {
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: departments, error, refetch } = useGetDepartmentsQuery();
  const [createHr, { isLoading }] = useCreateHrMutation();
  const { register, handleSubmit, reset, watch, setValue } =
    useForm<HRSpecialistForm>();

  const onSubmit = async (data: HRSpecialistForm) => {
    try {
      const newHr = {
        department: Number(data.department),
        role: 2,
        email: data.email,
        userName: data.login,
        fullName: data.fullName,
        password: data.password,
        phone: data.phone,
        subDepartment: Number(data.subDepartment),
      };
      await createHr(newHr).unwrap();
      await refetch();
      setIsModalOpen(false);
    } catch (error) {
      toast({
        title: "Ошибка создания HR специалиста!",
        variant: "destructive",
      });
    }
  };

  const depId = watch(ECommonFields.DEPARTMENT);

  const selectedDepartment = useMemo(
    () =>
      Array.isArray(departments)
        ? departments.find((d) => String(d.id) === String(depId)) ?? null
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
    const current = watch("subDepartment");
    const exists = institutionOptions.some((o) => o.name === current);
    if (!exists) {
      setValue("subDepartment", "");
    }
  }, [institutionOptions, setValue, watch]);

  return (
    <div className="flex justify-between items-center mb-6 mt-5">
      <h1 className="text-2xl font-bold">HR-специалисты</h1>
      <div className="flex gap-3">
        <Input
          placeholder="Поиск"
          value={searchTerm}
          // onChange={(e) => dispatch(setSearchTerm(e.target.value))}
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
              <Label>{ElokalesKeys.FULLNAME}</Label>
              <Input
                {...register(ECommonFields.FULL_NAME)}
                placeholder={ElokalesKeys.FULLNAME}
                required
              />
            </div>
            <div>
              <Label>{ElokalesKeys.LOGIN}</Label>
              <Input
                {...register(ECommonFields.LOGIN)}
                placeholder={ElokalesKeys.LOGIN}
                required
              />
            </div>
            <div>
              <Label>{ElokalesKeys.PASSWORD}</Label>
              <Input
                {...register(ECommonFields.PASSWORD)}
                placeholder={ElokalesKeys.PASSWORD}
                required
              />
            </div>

            <div>
              <Label>Телефон</Label>
              <Input
                {...register(ECommonFields.PHONE)}
                placeholder="+7..."
                required
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                {...register(ECommonFields.EMAIL)}
                placeholder={ElokalesKeys.EMAIL}
                required
              />
            </div>
            <fieldset className="mb-6 border rounded-md p-4">
              {" "}
              <div className="mb-2 flex gap-4">
                <div className="w-1/2">
                  <Label htmlFor={ECommonFields.DEPARTMENT}>Департамент</Label>
                  <Select
                    {...register(ECommonFields.DEPARTMENT)}
                    value={watch(ECommonFields.DEPARTMENT)}
                    onValueChange={(value) =>
                      setValue(ECommonFields.DEPARTMENT, value, {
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
                  <Label htmlFor="subDepartment">
                    Подведомтсвенное учреждение
                  </Label>
                  <Select
                    {...register("subDepartment")}
                    value={watch("subDepartment")}
                    onValueChange={(value) =>
                      setValue("subDepartment", value, {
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
            </fieldset>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
              >
                Отмена
              </Button>
              <Button type="submit">Добавить</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
