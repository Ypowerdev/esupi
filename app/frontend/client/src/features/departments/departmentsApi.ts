import { API_BASE_URL } from '@/shared/consts/api';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
export interface DepartmentNode {
    id: number;
    name: string;
    children: DepartmentNode[];
  }
  export type DepartmentsResponse = DepartmentNode[];
  console.log(import.meta.env.DEV)
  export const departmentsApi = createApi({
    reducerPath: 'departmentsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
      }),
    endpoints: (builder) => ({
      getDepartments: builder.query<DepartmentsResponse, void>({
        query: () => 'departments',
      }),
    }),
  });
  

export const { useGetDepartmentsQuery } = departmentsApi;
