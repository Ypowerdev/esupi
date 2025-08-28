import { API_BASE_URL } from '@/shared/consts/api';
import { TimeSlot } from '@/shared/types/TimeSlot/TimeSlot';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';



export const timeSlotsApi = createApi({
  reducerPath: 'timeSlotsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    getTimeSlots: builder.query<TimeSlot[], void>({
      query: () => 'time_slots',
    }),
  }),
});

export const { useGetTimeSlotsQuery } = timeSlotsApi;