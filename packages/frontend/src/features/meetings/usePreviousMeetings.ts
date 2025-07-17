import { baseApi } from '../../app/baseApi';
import type { Meeting } from '../../../../shared/src/types/Meeting';

export const previousMeetingsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPreviousMeetings: builder.query<Meeting[], { familyId: string; sort?: string }>({
            query: ({ familyId, sort = "dateDesc" }) => ({
                url: '/meetings',
                params: {
                    familyId,
                    sort,
                },
            }),
            providesTags: ['Meeting'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetPreviousMeetingsQuery } = previousMeetingsApi;

export const usePreviousMeetings = (familyId: string) => {
    return useGetPreviousMeetingsQuery(
        { familyId, sort: "dateDesc" },
        { skip: !familyId }
    );
};