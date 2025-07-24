import { baseApi } from '../app/baseApi';
import type { Meeting } from '../../../shared/src/types/Meeting';

export interface CreateMeetingRequest {
  meetingData: any;
  financialData: any;
}

export const meetingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteMeeting: builder.mutation<void, string>({
      query: (id) => ({
        url: `/meetings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Meeting'],
    }),

    updateMeeting: builder.mutation<Meeting, { id: string; updatedData: any }>({
      query: ({ id, updatedData }) => ({
        url: `/meetings/${id}`,
        method: 'PUT',
        body: updatedData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Meeting', id },
        'Meeting',
      ],
    }),

    createMeeting: builder.mutation<Meeting, CreateMeetingRequest>({
      query: ({ meetingData, financialData }) => ({
        url: '/meetings/dashboard',
        method: 'POST',
        body: {
          meetingData,
          financialData,
        },
      }),
      invalidatesTags: ['Meeting'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useDeleteMeetingMutation,
  useUpdateMeetingMutation,
  useCreateMeetingMutation,
} = meetingsApi;