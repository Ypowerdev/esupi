import { API_BASE_URL } from "@/shared/consts/api";
import { HrSpecialist } from "@/shared/types/HrSpecialist/HrSpecialist";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export type HrResponse = {
  status: boolean;
  data: HrSpecialist[];
};

export interface CreateHrDto {
  fullName: string;
  userName: string;
  phone: string;
  password: string;
  email: string;
  department: number;
  subDepartment: number;
  role:number
}


export type CreateHrResponse = {
  status: boolean;
  data: HrSpecialist;
};
export const hrSpecialistsApi = createApi({
  reducerPath: "hrSpecialistsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getHr: builder.query<HrResponse, void>({
      query: () => "hrusers",
      keepUnusedDataFor: 10,
      
    }),
    
    createHr: builder.mutation<CreateHrResponse, CreateHrDto>({
      query: (body) => ({
        url: "user/create",
        method: "POST",
        body,
      }),
     
    }),
  }),
  
  refetchOnMountOrArgChange: true,
});

export const { useGetHrQuery , useCreateHrMutation} = hrSpecialistsApi;