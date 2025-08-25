import { Status } from "../Status";

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  recordType?: string;
  email?: string;
  extendedProps: {
    date: string;
    phone: string;
  };
  slotDuration: string;
  specialistId?: number;
  specialistName: string;
  poligrafologistName?: string;

  // Поля должности (Плановый + Входной + Перевод)
  department?: string;
  institutionType?: string;
  division?: string;
  position?: string;
  newDepartment?: string
  newInstitutionType?: string;
  newDivision?: string;
  newPosition?: string;

  // Только для "Входной"
  resumeFile?: File | null;
  resumeLink?: string;
  hrComment?: string;
  sbComment?: string;
  status?: Status;
}

export interface Appointment {
  id: string;
  candidate: string;
  status?: string;
  created: Date;
  slotDuration: number;
}
