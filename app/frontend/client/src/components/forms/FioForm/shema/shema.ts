import { z } from "zod";

export const schema = z.object({
  fullName: z.string().min(1, "Введите ФИО"),
  slotDuration: z.string().min(1, "Выберите слот"),
});

export type FormSchema = z.infer<typeof schema>;
