
import { baseApi } from "../../app/baseApi"

export const dashboardAPI = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchMentorDashboardData: builder.query<any, void>({
      query: () => '/dashboard/mentor',
     // providesTags: ['Dashboard'],
    }),
  }),
});

export const { useFetchMentorDashboardDataQuery } = dashboardAPI;