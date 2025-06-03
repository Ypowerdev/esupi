export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    slotDuration: string;
}

export interface FormData {
  lastName: string;
  firstName: string;
  email: string;
  phone: string;
  middleName?: string;
  slotDuration: string;
  date: string;
}

export interface CloseEventFormData {
    comment: string;
}