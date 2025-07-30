export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  recordType?: string;
  email?: string;
  phone?: string;
  date?: string; // Дата рождения
  slotDuration: string;
  specialistName: string; 
  poligrafologistName?: string;

  // Поля должности (Плановый + Входной + Перевод)
  department?: string;
  institutionType?: string;
  division?: string;
  position?: string;

  // Только для "Входной"
  resumeFile?: File | null;
  resumeLink?: string;
  hrComment?: string;
  sbComment?: string;
}

export interface Appointment {
  id: string;
  candidate: string;
  status?: string;
  created: Date;
  slotDuration: number;
}
