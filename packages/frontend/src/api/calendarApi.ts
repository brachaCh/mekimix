import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CalendarEvent } from '../../../shared/src/types/calendarEvent';

export const calendarApi = createApi({
  reducerPath: 'calendarApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/api/calendar/' , credentials: 'include'}),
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
