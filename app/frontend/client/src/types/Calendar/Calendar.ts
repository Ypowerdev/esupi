export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  slotDuration: string;
}

export interface Appointment {
  id: string;
  candidate: string;
  status?: string;
  created: Date;
  slotDuration: number;
}
