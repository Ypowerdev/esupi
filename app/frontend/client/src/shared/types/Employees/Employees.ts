import { DepartmentNode } from "../Department/Department";
import { Status } from "../Status/Status";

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

export interface Candidate {
id: number;
fullName: string;
email: string;
phone: string;
resumeUrl: string | null;
resumePath: string | null;
birthDate: string;   
department: string;   
}

export interface TimeSlot {
id: number;
title: string;       
}

export interface ExaminationTypeInfo {
id: number;
title: string;      
}



export interface IntervieweeDetail {
id: number;
candidate: Candidate;
timeSlot: TimeSlot;
examinationDate: string;    
type: ExaminationTypeInfo;
status: Status;
department: DepartmentNode; 
    comment: string | null;
    
}


  