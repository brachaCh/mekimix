import { baseApi } from '../../app/baseApi';
import { ChangePasswordInputs } from "../users/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    changePassword: builder.mutation<void, ChangePasswordInputs>({
      query: (body) => ({
        url: "/api/user/password",
        method: "PUT",
        body
      })
    })
  })
});

export const { useChangePasswordMutation } = userApi;
