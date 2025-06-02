export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
}

export interface FormData {
  lastName: string;
  firstName: string;
  middleName?: string;
  appointmentTime: string;
}

export interface CloseEventFormData {
    comment: string;
}