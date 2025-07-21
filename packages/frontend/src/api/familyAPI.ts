import { baseApi } from '../app/baseApi';
import { Family } from "@mekimix/shared/dist/types/Family";
import { addFamilyInput } from '../features/families/familySchema';

export const familyAPI = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getFamilyById: builder.query<Family, string>({
      query: (id) => `/families/${id}`,
      providesTags: ['Family'],
    }),
     updateFamilyStatus: builder.mutation<void, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/families/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Family"],
    }),
     getAllFamilies: builder.query<any[], void>({
      query: () => "/families",
      providesTags: ["Family"],
    }),
     addFamily: builder.mutation<{ message: string }, addFamilyInput>({
      query: (familyData) => ({
        url: 'families',
        method: 'POST',
        body: familyData,
      }),
    }),
  }),
});

export const { useGetFamilyByIdQuery,useUpdateFamilyStatusMutation ,useGetAllFamiliesQuery,useAddFamilyMutation } = familyAPI;
