import { LabelHTMLAttributes } from "react";
import { FieldError } from "react-hook-form";

export interface FormData {
  id?: string;
  recordType: string;
  entrySubtype?: string[];
  fullName: string;
  email: string;
  date: string;
  extendedProps: {
    birthDate: string;
    phone: string;
  };
  hrFullName: string;
  polygraphistFullName: string;
  slotDuration: string;
  department?: string;
  institutionType?: string;
  division?: string;
  position?: string;
  newDepartment?: string
  newInstitutionType?: string;
  newDivision?: string;
  newPosition?: string;
  resumeOption?: "link" | "file";
  resumeLink?: string;
  resumeFile?: File | null;
  commentType?: "sb" | "hr";
  comment?: string;

}
export interface CloseEventFormData {
  comment: string;
  isNotShowUp: boolean;
}

export interface AddSlotFormData {
  id: string;
  currentClickDay: string;
}

export interface LabelProps
  extends React.DetailedHTMLProps<
    LabelHTMLAttributes<HTMLLabelElement>,
    HTMLLabelElement
  > {
  isRequired?: boolean;
  isError?: FieldError | undefined;
}

export type Specialist = {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  allowedSlots: Record<string, string[]>;
};
