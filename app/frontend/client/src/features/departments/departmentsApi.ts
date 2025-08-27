import { API_BASE_URL } from '@/shared/consts/api';
import { DepartmentNode } from '@/shared/types/Department/Department';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export type DepartmentsResponse = DepartmentNode[];
  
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
