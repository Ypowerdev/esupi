import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AddSlotFormData } from "@/shared/types/Form/Form";
import { useForm } from "react-hook-form";
import { FormLabel } from "../FormLabel";
import { useGetHrQuery } from "@/features/hrSpecialists/hrSpecialistsApi";

interface Props {
  currentClickDay: string;
  onSubmit: (data: AddSlotFormData) => void;
  onCancel: VoidFunction;
  setSelectedHrId: (id: number | null) => void;
}

export const AddSlotForm = ({
  currentClickDay,
  setSelectedHrId,
  onSubmit,
  onCancel,
}: Props) => {
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<AddSlotFormData>({
    defaultValues: {
      id: "",
      currentClickDay: currentClickDay,
    },
  });
  const { data: hrSpecialistsResponse } = useGetHrQuery();
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-6">
        <FormLabel isRequired={true} isError={errors.id}>
          Выберите специалиста
        </FormLabel>
        <div className="relative z-50 ">
          <Select
            {...register("id", {
              required: "Это поле обязательно",
            })}
            value={watch("id")}
            onValueChange={(value) => {
              setValue("id", value);
              setSelectedHrId(Number(value));
            }}
          >
            <SelectTrigger className="w-full px-3 py-2 border-2 border-black-800 rounded-md focus:ring-5">
              <SelectValue placeholder="Выберите специалиста" />
            </SelectTrigger>
            <SelectContent>
              {Array.isArray(hrSpecialistsResponse) &&
                hrSpecialistsResponse.map((specialist) => (
                  <SelectItem key={specialist.id} value={String(specialist.id)}>
                    {specialist.fullname}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
        {errors.id && (
          <p className="mt-1 text-sm text-red-500">{errors.id.message}</p>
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
          className="px-4 py-2 text-sm font-medium text-white bg-green-800 rounded-md hover:bg-green-700"
        >
          Добавить
        </button>
      </div>
    </form>
  );
};
