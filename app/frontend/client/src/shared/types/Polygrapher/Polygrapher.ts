export interface Polygrapher {
    id: number;
    userName?: string; // логин в системе
    fullName: string;
    phone: string;
    email: string;
    department: {
        id: number;
        name: string;
    }
    schedule: ScheduleItem[];
}

export interface ScheduleItem {
    day: string;
    maxClients: number;
}

export type PolygrapherFormData = Omit<Polygrapher, 'id' | 'userName'> & Partial<Pick<Polygrapher, 'department'>>;
