interface ScheduleItem {
    day: string;
    maxClients: number;
  }
  
  export interface Polygrapher {
    id: number;
    name: string;
    login: string;
    password: string;
    phone: string;
    email: string;
    schedule: ScheduleItem[];
  }