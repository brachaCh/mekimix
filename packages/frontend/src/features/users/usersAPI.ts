import { baseApi } from '../../app/baseApi'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateUser: builder.mutation<
      { message: string; user: { id: string; name: string; roles: string; email: string } },
      { name: string; email: string; phone: string }
    >({
      query: (userData) => ({
        url: '/api/user',        // ודא שזה הנתיב הנכון לעדכון משתמש
        method: 'PUT',
        body: userData,
        credentials: 'include',
      }),
    }),
  }),
  overrideExisting: false,
})

export const { useUpdateUserMutation } = authApi
