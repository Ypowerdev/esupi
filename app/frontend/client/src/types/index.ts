export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    slotDuration: string;
}

export interface Appointment {
    id: string;
    candidate: string;
    status?: string;
    created: Date;
    slotDuration: number;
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

export interface AvailableSlot {
  id: number;
  isOpen: boolean;
  polygraphologistId: number;
}