
import { baseApi } from '../app/baseApi';

// export const usersApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     changePassword: builder.mutation<void, { password: string; newPassword: string }>({
//       query: (body) => ({
//         url: '/user/password',
//         method: 'PUT',
//         body,
//       }),
//     }),
//   }),
// });

// export const { useChangePasswordMutation } = usersApi;

import { ChangePasswordValues } from "../features/users/changePasswordSchema";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    changePassword: builder.mutation<
      void,
      { userId: string; body: ChangePasswordValues }
    >({
      query: ({ userId, body }) => ({
        url: `/user/${userId}/password`,
        method: "PUT",
        body,
      }),
    }),
  }),
});

export const { useChangePasswordMutation } = userApi;


