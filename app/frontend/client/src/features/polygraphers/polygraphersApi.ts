import { API_BASE_URL } from "@/shared/consts/api";
import { Polygrapher, ScheduleItem} from "@/shared/types/Polygrapher/Polygrapher";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type PolygrapherResponse = {
    status: boolean;
    data: Array<Polygrapher>
};
export interface CreatePolygrapherDto {
    fullName: string;
    userName: string;
    phone: string;
    password: string;
    email: string;
    role: number
    schedule:  ScheduleItem[];
}
  export type CreatePolygrapherResponse = {
    status: boolean;
    data: Polygrapher;
  };

export const polygraphersApi = createApi({
    reducerPath: 'polygraphersApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
    }),
    tagTypes: ["Polygraphers"],
    endpoints: (builder) => ({
        getPolygraphers: builder.query<PolygrapherResponse, void>({
            query: () => 'polyusers',
            keepUnusedDataFor: 10,
            providesTags: (result) => {
                return result
                    ? [
                        ...result.data.map(({ id }) => ({ type: "Polygraphers" as const, id })),
                        { type: "Polygraphers", id: "LIST" },
                    ]
                    : [{ type: "Polygraphers", id: "LIST" }]
            },
        }),
          createPolygrapher: builder.mutation<CreatePolygrapherResponse, CreatePolygrapherDto>({
              query: (body) => ({
                url: "user/create",
                method: "POST",
                body,
              }),
             
            }),
    }),
    
    refetchOnMountOrArgChange: true,
})

export const { useGetPolygraphersQuery, useCreatePolygrapherMutation} = polygraphersApi;