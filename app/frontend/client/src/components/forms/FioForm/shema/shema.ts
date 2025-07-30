import { z } from "zod";

export const schema = z.object({
  fullName: z.string().min(1, "Введите ФИО"),
  slotDuration: z.string().min(1, "Выберите слот"),
  extendedProps: z.object({
    date: z.string().min(1, "Выберите дату рождения"),
    phone: z
      .string()
      .min(10, "Введите корректный номер телефона")
      .regex(/^\+?[0-9\s\-()]{10,15}$/, "Некорректный номер"),
  }),
});

export type FormSchema = z.infer<typeof schema>;
