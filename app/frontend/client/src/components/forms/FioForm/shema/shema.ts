import { z } from "zod";

export const schema = z.object({
  recordType: z.string().min(1, "Выберите тип"),
  fullName: z.string().min(1, "Введите ФИО"),
  date: z.string().min(1, "Укажите дату рождения"),
  //   email: z.string().email("Введите email"),
  //   phone: z.string().min(1, "Введите телефон"),
  slotDuration: z.string().min(1, "Выберите слот"),
});

export type FormSchema = z.infer<typeof schema>;
