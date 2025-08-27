import { API_BASE_URL } from '@/shared/consts/api';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface TimeSlot {
  id: number;
  title: string;   
  defaultOn: boolean; 
}

export const timeSlotsApi = createApi({
  reducerPath: 'timeSlotsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    getTimeSlots: builder.query<TimeSlot[], void>({
      query: () => 'api/time_slots',
    }),
  }),
});

export const { useGetTimeSlotsQuery } = timeSlotsApi;