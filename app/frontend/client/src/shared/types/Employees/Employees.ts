import { DepartmentNode } from "../Department/Department";
import { ExaminationTypes } from "../ExaminationTypes/ExaminationTypes";
import { Status } from "../Status/Status";
import { TimeSlot } from "../TimeSlot/TimeSlot";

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

export interface IntervieweeDetail {
    id: number;
    candidate: Candidate;
    timeSlot: TimeSlot;
    examinationDate: string;    
    type: ExaminationTypes;
    status: Status;
    department: DepartmentNode; 
    subDepartment: DepartmentNode; 
    division: string;
    position: string
    comment: string | null;
    newDepartment?: DepartmentNode ;
    newSubDepartment?: DepartmentNode;
    newDivision?: string;
    newPosition?: string;
    
}


  