import { z } from "zod";

const required = "Поле обязательно к заполнению";

export const schema = z
  .object({
    fullName: z.string().nonempty(required),
    date: z.string().optional(),
    slotDuration: z.string().nonempty(required),
    recordType: z.string().nonempty(required),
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
      birthDate: z.string().nonempty(required),
      phone: z.string().nonempty(required),
    }),
  })
  .superRefine((values, context) => {
    if (values.recordType === "2") {
      if (values.comment === "" && values.resumeOption === "file") {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: required,
          path: ["resumeFile"],
        });
      } else if (values.comment === "" && values.resumeOption === "link") {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: required,
          path: ["resumeLink"],
        });
      }
    }
  });

export type FormSchema = z.infer<typeof schema>;
