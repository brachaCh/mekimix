import { baseApi } from '../app/baseApi';
import { Family } from '../../../shared/src/types/Family';

export const familiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFamilyById: builder.query<Family, string>({
      query: (id) => `/families/${id}`,
      providesTags: ['Family'],
    }),
  }),
});

export const { useGetFamilyByIdQuery } = familiesApi;
