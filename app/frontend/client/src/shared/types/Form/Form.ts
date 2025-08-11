export interface FormData {
  id?: string;
  recordType: string;
  entrySubtype?: string[];
  fullName: string;
  email: string;
  extendedProps: {
    date: string;
    phone: string;
  };
  slotDuration: string;
  department?: string;
  institutionType?: string;
  division?: string;
  position?: string;
  resumeOption?: "link" | "file";
  resumeLink?: string;
  resumeFile?: File | null;
  commentType?: "sb" | "hr";
  hrComment?: string;
  sbComment?: string;
}
export interface CloseEventFormData {
  comment: string;
  isNotShowUp: boolean;
}

export interface AddSlotFormData {
  id: string;
  currentClickDay: string;
}

export type Specialist = {
  id: number;
  name: string;
  phone: string;
  email: string;
  allowedSlots: Record<string, string[]>;
};
