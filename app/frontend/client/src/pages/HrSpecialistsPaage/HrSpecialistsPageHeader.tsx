import { Modal } from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addHrSpecialist,
  selectHrSearchTerm,
  selectHrSpecialists,
  setSearchTerm,
} from "@/features/hrSpecialists/hrSpecialistsSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface HrFormData {
  name: string;
  phone: string;
  email: string;
}
export const HrSpecialistsPageHeader = () => {
  const hrSpecialists = useAppSelector(selectHrSpecialists);
  const searchTerm = useAppSelector(selectHrSearchTerm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();

  const { register, handleSubmit, reset } = useForm<HrFormData>();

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
