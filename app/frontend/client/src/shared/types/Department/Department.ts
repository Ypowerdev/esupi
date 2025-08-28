export interface DepartmentNode {
    id: number;
    name: string;
    children?: DepartmentNode[];
}