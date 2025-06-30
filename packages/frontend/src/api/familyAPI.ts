import { baseApi } from '../app/baseApi';
export interface familyAPI {
  _id: string;
  name: string;
  phone: string;
  email?: string;
}
export const familiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFamilyById: builder.query<familyAPI, string>({
      query: (id) => `/families/${id}`,
      providesTags: ['Family'],
    }),
  }),
});
export const { useGetFamilyByIdQuery } = familiesApi;