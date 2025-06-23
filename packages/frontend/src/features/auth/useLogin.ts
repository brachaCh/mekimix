import { baseApi } from '../../app/baseApi'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<{message: string ,user: { id: string; name: string; roles: string,email:string }},{ email: string; password: string }>
      ({
      query: (credentials) => ({
        url: '/api/signIn',
        method: 'POST',
        body: credentials,
        credentials: 'include',
      }),
    }),
  }),
  overrideExisting: false,
})

export const { useLoginMutation } = authApi



