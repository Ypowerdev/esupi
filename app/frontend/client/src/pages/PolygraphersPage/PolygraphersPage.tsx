import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/Modal/Modal";
import { useForm } from "react-hook-form";
import { ITableHeaderColumn } from "@/shared/types/TableHeader/TableHeader";
import { TableHeaderCustom } from "@/shared/ui/TableHeaderCustom/TableHeaderCustom";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import {
  addPolygrapher,
  deletePolygrapher,
  Polygrapher,
  selectPolygraphers,
} from "@/features/polygraphers/polygraphersSlice";
import { MdDelete } from "react-icons/md";

interface ScheduleItem {
  day: string;
  maxClients: number;
}

interface PolygrapherFormData {
  name: string;
  phone: string;
  email: string;
  schedule: ScheduleItem[];
}

const columns: ITableHeaderColumn[] = [
  { id: "id", label: "#", align: "center", width: "50px" },
  { id: "fullName", label: "ФИО", align: "left" },
  { id: "phone", label: "Телефон", align: "left" },
  { id: "email", label: "Email", align: "left" },
  {
    id: "availability",
    label: "Доступность (записей в неделю)",
    align: "center",
  },
  { id: "icon", label: "", align: "left" },
];

export default function PolygraphersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const polygraphers = useAppSelector(selectPolygraphers);

  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = polygraphers.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const { register, handleSubmit, reset } = useForm<Polygrapher>({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
  });

  const onSubmit = (data: PolygrapherFormData) => {
    dispatch(
      addPolygrapher({
        id: polygraphers.length + 1,
        ...data,
      })
    );
    reset();
    setIsModalOpen(false);
  };

  return (
    <div className="h-full w-full pr-8 pt-6">
      <div className="flex justify-between items-center mb-6 mt-5">
        <h1 className="text-2xl font-bold">Полиграфологи</h1>
        <div className="flex gap-3">
          <Input
            placeholder="Поиск..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Button onClick={() => setIsModalOpen(true)}>
            + Добавить полиграфолога
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Список полиграфологов</CardTitle>
            <CardDescription>Всего: {filtered.length}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table className="w-full border-collapse">
              <TableHeaderCustom columns={columns} />
              <TableBody>
                {filtered.map((p, idx) => (
                  <TableRow key={p.id} className="even:bg-gray-50">
                    <TableCell className="border px-4 py-2">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="border px-4 py-2">{p.name}</TableCell>
                    <TableCell className="border px-4 py-2">
                      {p.phone}
                    </TableCell>
                    <TableCell className="border px-4 py-2">
                      {p.email}
                    </TableCell>
                    <TableCell className="border px-4 py-2">
                      {p.schedule
                        .map((s) => `${s.day}: ${s.maxClients}`)
                        .join(", ")}
                    </TableCell>
                    <TableCell className="border px-4 py-2 text-center">
                      <Button
                        variant="ghost"
                        onClick={() => dispatch(deletePolygrapher(p.id))}
                      >
                        <MdDelete className="h-5 w-5 text-green-800" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center py-4 text-gray-500"
                    >
                      Нет данных
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Добавить полиграфолога"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">ФИО</label>
              <Input {...register("name")} placeholder="Введите ФИО" required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Телефон</label>
              <Input {...register("phone")} placeholder="+7 (999) 123-45-67" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <Input {...register("email")} placeholder="example@mail.com" />
            </div>
            <div>
              <h4 className="font-medium mb-2">Доступность</h4>
              <div className="space-y-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span>
                      {
                        [
                          "Понедельник",
                          "Вторник",
                          "Среда",
                          "Четверг",
                          "Пятница",
                        ][i]
                      }
                    </span>
                    <Input
                      type="number"
                      min={0}
                      className="w-20"
                      {...register(`schedule.${i}.maxClients` as const, {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                ))}
              </div>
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
}
