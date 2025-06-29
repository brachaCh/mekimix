import { baseApi } from '../../app/baseApi';
import { User } from '../../../../shared/src/types/User';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserById: builder.query<User, string>({
      query: (id) => `/user/${id}`,
    }),
  }),
});

export const { useGetUserByIdQuery } = usersApi;
