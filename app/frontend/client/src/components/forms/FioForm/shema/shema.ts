import { z } from "zod";

export const schema = z.object({
  fullName: z.string().optional(),
  date: z.string().optional(),
  slotDuration: z.string().optional(),
  recordType: z.string().optional(),
  department: z.string().optional(),
  institutionType: z.string().optional(),
  division: z.string().optional(),
  position: z.string().optional(),
  newDepartment: z.string().optional(),
  newInstitutionType: z.string().optional(),
  newDivision: z.string().optional(),
  newPosition: z.string().optional(),
  resumeOption: z.string().optional(),
  resumeLink: z.string().optional(),
  resumeFile: z.any().optional(),
  comment: z.string().optional(),
  email: z.string().email("Некорректный email").optional(),
  commentType: z.string().optional(),
  extendedProps: z.object({
    birthDate: z.string().optional(),
    phone: z.string().optional(),
  }),
});

export type FormSchema = z.infer<typeof schema>;
