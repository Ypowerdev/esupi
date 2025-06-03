export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    slotDuration: string;
}

export interface FormData {
  lastName: string;
  firstName: string;
  middleName?: string;
  slotDuration: string;
}

export interface CloseEventFormData {
    comment: string;
}