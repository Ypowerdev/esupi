import { API_BASE_URL } from '@/shared/consts/api';
import { ExaminationTypes } from '@/shared/types/ExaminationTypes/ExaminationTypes';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface ExaminationTypesResponse {
  status: string;
  data: ExaminationTypes[];
}
  
  export const examinationTypesApi = createApi({
    reducerPath: 'examinationTypesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
      }),
    endpoints: (builder) => ({
      getExaminationTypes: builder.query<ExaminationTypesResponse, void>({
        query: () => 'examination/types',
     
       
      }),
    }),
  });
  

export const { useGetExaminationTypesQuery } = examinationTypesApi;