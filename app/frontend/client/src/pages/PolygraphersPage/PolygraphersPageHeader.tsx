import { Modal } from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addPolygrapher,
  selectPolygraphers,
  selectSearchTerm,
  setSearchTerm,
} from "@/features/polygraphers/polygraphersSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { ECommonFields } from "@/shared/Enums/ECommonFields";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { Polygrapher } from "@/shared/types/Polygrapher/Polygrapher";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ScheduleItem {
  day: string;
  maxClients: number;
}

interface PolygrapherFormData {
  name: string;
  login: string;
  password: string;
  phone: string;
  email: string;
  schedule: ScheduleItem[];
}

export const PolygraphersPageHeader = () => {
  const polygraphers = useAppSelector(selectPolygraphers);
  const searchTerm = useAppSelector(selectSearchTerm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();

  const { register, handleSubmit, reset } = useForm<Polygrapher>({
    defaultValues: {
      name: ECommonFields.EMPTY,
      login: ECommonFields.EMPTY,
      password: ECommonFields.EMPTY,
      phone: ECommonFields.EMPTY,
      email: ECommonFields.EMPTY,
      schedule: [
        { day: ElokalesKeys.MONDAY, maxClients: 2 },
        { day: ElokalesKeys.TUESDAY, maxClients: 2 },
        { day: ElokalesKeys.WEDNESDAY, maxClients: 2 },
        { day: ElokalesKeys.THURSDAY, maxClients: 1 },
        { day: ElokalesKeys.FRIDAY, maxClients: 1 },
      ],
    },
  });

  const onSubmit = (data: PolygrapherFormData) => {
    const newPolygrapher = {
      name: data.name,
      login: data.login,
      password: data.password,
      phone: data.phone,
      email: data.email,
      role: 3,
      shedule: data.schedule,
    };
    console.log("p", newPolygrapher);
    // reset();
    // setIsModalOpen(false);
  };

  return (
    <div className="flex justify-between items-center mb-6 mt-5">
      <h1 className="text-2xl font-bold">Полиграфологи</h1>
      <div className="flex gap-3">
        <Input
          placeholder={ElokalesKeys.SEARCH}
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="max-w-sm"
        />
        <Button onClick={() => setIsModalOpen(true)}>
          {ElokalesKeys.ADD_POLYGRAPHER}
        </Button>
      </div>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={ElokalesKeys.ADD_POLYGRAPH}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="px-4">
            <div>
              <Label>{ElokalesKeys.FULLNAME}</Label>
              <Input
                {...register(ECommonFields.NAME)}
                placeholder={ElokalesKeys.NAME_PLACEHOLDER}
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
              <Label>{ElokalesKeys.PHONE}</Label>
              <Input
                {...register(ECommonFields.PHONE)}
                placeholder={ElokalesKeys.PHONE_PLACEHOLDER}
              />
            </div>
            <div>
              <Label>{ElokalesKeys.EMAIL}</Label>
              <Input
                {...register(ECommonFields.EMAIL)}
                placeholder={ElokalesKeys.EMAIL_PLACEHOLDER}
              />
            </div>
            <div className="mt-4">
              <h4 className="font-medium mb-2">Доступность записей в неделю</h4>
              <div className="space-y-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span>
                      {
                        [
                          ElokalesKeys.MONDAY,
                          ElokalesKeys.TUESDAY,
                          ElokalesKeys.WEDNESDAY,
                          ElokalesKeys.THURSDAY,
                          ElokalesKeys.FRIDAY,
                        ][i]
                      }
                    </span>
                    <Input
                      type="number"
                      min={0}
                      className="w-20"
                      {...register(
                        `${ECommonFields.SCHEDULE}.${i}.${ECommonFields.MAX_CLIENTS}` as const,
                        {
                          valueAsNumber: true,
                        }
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
              >
                {ElokalesKeys.CANCEL}
              </Button>
              <Button type="submit">{ElokalesKeys.SAVE}</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
