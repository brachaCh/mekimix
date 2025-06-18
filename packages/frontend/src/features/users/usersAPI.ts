
import { baseApi } from '../../app/baseApi';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    changePassword: builder.mutation<void, { password: string; newPassword: string }>({
      query: (body) => ({
        url: '/user/password',
        method: 'PUT',
        body,
      }),
    }),
  }),
});

export const { useChangePasswordMutation } = usersApi;
