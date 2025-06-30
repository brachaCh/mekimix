import { UserToken } from '../../../shared/src/types/User';
import { baseApi } from '../app/baseApi'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<{message: string ,user:UserToken},{ email: string; password: string }>
      ({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
        credentials: 'include',
      })
    }),
  }),
  overrideExisting: false,
})

export const { useLoginMutation } = authApi