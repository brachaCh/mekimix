import { baseApi } from '../app/baseApi';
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


