export interface HRSpecialistForm {
    id: number
    fullName: string;
    login: string;
    phone: string;
    password: string;
    email: string;
    department: string;
    subDepartment: string;
}
export interface HrSpecialist {
    id: number;
    fullName: string;
    phone: string;
    email: string;
    department: {
      id: number,
      name: string
    }
    subDepartment: number
    allowedSlots: Record<string, string[]>;
  }
  