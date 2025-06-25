

import { baseApi } from '../../app/baseApi';
import type { Family } from '../../../../shared/src/types/Family';
import type { Task } from '../../../../shared/src/types/Task';
import type { Meeting } from '../../../../shared/src/types/Meeting';

export interface MentorDashboardResponse {
  families: Family[];
  tasks: Task[];
  meetings: Meeting[];
}

export const dashboardAPI = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMentorDashboard: builder.query<MentorDashboardResponse, void>({
      query: () => '/dashboard/mentor',
      providesTags: ['Family', 'Meeting'], 
    }),
  }),
  overrideExisting: false,
});

export const { useGetMentorDashboardQuery } = dashboardAPI;
