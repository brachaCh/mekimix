import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CalendarEvent } from  '../../../shared/src/types/calendarEvent';

export const calendarApi = createApi({
  reducerPath: 'calendarApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/api/calendar/' }), 
  endpoints: (builder) => ({
    getEventsByMonth: builder.query<CalendarEvent[], void>({
      query: () => 'month', 
    }),
  }),
});

export const { useGetEventsByMonthQuery } = calendarApi;
