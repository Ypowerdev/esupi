export interface FormData {
  id: string;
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

export interface AddSlotFormData {
  id: string;
  currentClickDay: string;
}
