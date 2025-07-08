import { baseApi } from '../../app/baseApi';  

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateUser: builder.mutation<void, { name: string; email: string; phone: string }>({
      query: (user) => ({
        url: 'api/user/update-user',  
        method: 'PUT', 
        body: user,   
      }),
    }),
  }),
});

export const { useUpdateUserMutation } = usersApi; 
