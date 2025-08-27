import { API_BASE_URL } from "@/shared/consts/api";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HrSpecialist } from "./hrSpecialistsSlice";

// Handle Для подтягивания HR специалистов

export type HrResponse = {
  status: boolean;
  data: HrSpecialist[];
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
  }),
  refetchOnMountOrArgChange: true,
});

export const { useGetHrQuery } = hrSpecialistsApi;