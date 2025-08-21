import { useForm } from "react-hook-form";
import { CloseEventFormData } from "@/shared/types/Form/Form";
import { FormLabel } from "../FormLabel";

interface CloseEventFormProps {
  onSubmit: (data: CloseEventFormData) => void;
  onCancel: () => void;
}

export const CloseEventForm = ({ onSubmit, onCancel }: CloseEventFormProps) => {
  const {
    register,
    watch,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CloseEventFormData>({
    defaultValues: {
      comment: "",
      isNotShowUp: false,
    },
  });

  const isNotShowUp = watch("isNotShowUp");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-4">
        <FormLabel
          htmlFor="comment"
          isRequired={true}
          isError={errors.comment}
        >
          Комментарий
        </FormLabel>
        <textarea
          id="comment"
          className={`w-full px-3 py-2 border resize-none ${
            errors.comment ? "border-red-500" : "border-gray-300"
          } rounded-md shadow-sm focus:outline-none focus:ring-2 ${
            errors.comment ? "focus:ring-red-500" : "focus:ring-blue-500"
          } focus:border-transparent`}
          {...register("comment", { required: "Это поле обязательно" })}
        />
        {errors.comment && (
          <p className="mt-1 text-sm text-red-500">{errors.comment.message}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3">
        <label className="flex mr-auto items-center gap-2">
          <input
            type="checkbox"
            checked={isNotShowUp}
            onChange={() => {
              setValue("isNotShowUp", !isNotShowUp);
            }}
          />
          <span>Неявка</span>
        </label>

        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-green-800 rounded-md hover:bg-green-700"
        >
          Отправить
        </button>
      </div>
    </form>
  );
};
