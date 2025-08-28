import { API_BASE_URL } from "@/shared/consts/api";
import { Polygrapher} from "@/shared/types/Polygrapher/Polygrapher";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type PolygrapherResponse = {
    status: boolean;
    data: Array<Polygrapher>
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
    }),
    refetchOnMountOrArgChange: true,
})

export const { useGetPolygraphersQuery } = polygraphersApi;