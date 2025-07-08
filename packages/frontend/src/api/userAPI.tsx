import { baseApi } from '../app/baseApi';
import { UserToken } from '../../../shared/src/types/User';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserById: builder.query<UserToken, string>({
      query: (id) => `user/${id}`,
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),

    updateUser: builder.mutation<UserToken, Partial<UserToken>>({
      query: (user) => ({
        url: 'user/update-user',
        method: 'PUT',
        body: user,
        credentials: 'include',
      }),
      invalidatesTags: (result, error, { id }) =>
        id ? [{ type: 'User', id }] : [],
    }),
  }),
});

export const {
  useGetUserByIdQuery,
  useUpdateUserMutation,
} = userApi;
