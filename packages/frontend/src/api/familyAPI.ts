import { baseApi } from '../app/baseApi';
import { Family } from '../../../shared/src/types/Family';
import { addFamilyInput } from '../features/families/familySchema';

export const familiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getFamilyById: builder.query<Family, string>({
      query: (id) => `/families/${id}`,
      providesTags: ['Family'],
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

export const { useGetFamilyByIdQuery, useAddFamilyMutation } = familiesApi;
