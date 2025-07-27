import { CalendarEvent } from '../../../shared/src/types/calendarEvent';
import { baseApi } from '../app/baseApi'; 
export const calendarApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEventsByMonth: builder.query<CalendarEvent[], { meetingType?: string; family?: string }>({
      query: ({ meetingType = '', family = '' }) => ({
        url: 'month',
        params: { meetingType, family },
      }),
    }),
  }),
});

export const { useGetEventsByMonthQuery } = calendarApi;
