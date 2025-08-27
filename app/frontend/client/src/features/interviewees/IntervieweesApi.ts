import { API_BASE_URL } from "@/shared/consts/api";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type Employee = {
  fullName: string;
  email: string;
  examination_date: string;
  id: number;
  phone: string;
  status: "scheduled" | "completed" | "canceled";
  time: string;
};

export type EmployeeResponse = {
  status: boolean;
  data: Employee[];
};

export const intervieweesApi = createApi({
  reducerPath: "intervieweesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getInterviewees: builder.query<EmployeeResponse, void>({
      query: () => "interviewees",
      keepUnusedDataFor: 10,
    }),
  }),
  refetchOnMountOrArgChange: true,
});

export const { useGetIntervieweesQuery } = intervieweesApi;
