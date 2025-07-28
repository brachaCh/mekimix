import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Meeting } from '../../../../shared/src/types/Meeting'
import { MeetingFormValues } from './schemas/newMeetingSchema';


export const calendarApi = createApi({
    reducerPath: 'CalendarApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3001/api/calendar'
    }),
    endpoints: (builder) => ({
        getMeetingsByDay: builder.query<Meeting[], { mentorId: string; date: string }>({
            query: ({ mentorId, date }) => ({
                url: `/day`,
                method: 'GET',
                params: { mentorId, date },
            })
        }),
        getMeetingsByMonth: builder.query<Meeting[], { mentorId: string; month: string }>({
            query: ({ mentorId, month }) => ({
                url: '/month',
                method: 'GET',
                params: { mentorId, month },
            }),
        }),
        addNewMeeting: builder.mutation<void, MeetingFormValues>({
            query: (body) => ({
            url: '/',
            method: 'POST',
            body,
           }),
        }),
    })
})
export const {
    useGetMeetingsByDayQuery,
    useGetMeetingsByMonthQuery,
    useAddNewMeetingMutation,
} = calendarApi;