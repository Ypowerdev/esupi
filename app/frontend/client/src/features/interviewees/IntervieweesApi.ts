import { API_BASE_URL } from "@/shared/consts/api";
import { Employee, IntervieweeDetail } from "@/shared/types/Employees/Employees";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export type EmployeeResponse = {
  status: boolean;
  data: Employee[];
};
export type CreateExaminationResponse = {
  status: boolean;
  data: { id: number }; 
};
export interface CreateExaminationDto {
  fullName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  examinationDate: string;     
  timeSlotId: number;
  examinationTypeId: number;
  department?: number;
  subDepartment?: number;
  unit?: string;
  position?: string;
  comment?: string;
}

export const intervieweesApi = createApi({
  reducerPath: 'intervieweesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,  
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    getInterviewees: builder.query<EmployeeResponse, void>({
      query: () => 'interviewees',
      keepUnusedDataFor: 10,
    }),

  
    createExamination: builder.mutation<CreateExaminationResponse, CreateExaminationDto>({
      query: (body) => ({
        url: 'examinations/create',
        method: 'POST',
        body,
      }),
    
      invalidatesTags: [{ type: "Interviewees", id: "LIST" }],
    
    }),
    getIntervieweeById: builder.query<IntervieweeDetail, number | string>({
      query: (id) => `interviewees/${id}`,
      transformResponse: (
        resp: { status: string; data: IntervieweeDetail },
      ) => {
        return resp.data; 
      },
    })
  }),
  refetchOnMountOrArgChange: true,
  tagTypes: ['Interviewees'],
});

export const { useGetIntervieweesQuery, useCreateExaminationMutation,    useGetIntervieweeByIdQuery,      
  useLazyGetIntervieweeByIdQuery,    } = intervieweesApi;
