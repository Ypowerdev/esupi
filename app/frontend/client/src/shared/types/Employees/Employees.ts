export interface Employee {
    fullName: string;
    email: string;
    date: string;
    id: number;
    phone: string;
    status: "scheduled" | "completed" | "canceled";
    slotDuration: string;
    hrFullName?: string;
    polygraphistFullName?: string;
    birthDate: string
  };
  