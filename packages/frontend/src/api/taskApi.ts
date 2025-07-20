import { baseApi } from '../app/baseApi';

type Task = {
  id: string;
  description: string;
  comments: string;
  status: 'הושלם' | 'בתהליך' | 'pending';
};

type TransformedTask = {
  id: string;
  name: string;
  details: string;
  completed: boolean;
};

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<TransformedTask[], { meetingId: string }>({
      query: ({ meetingId }) => `tasks/getTasks?meeting_id=${meetingId}`,
      transformResponse: (response: Task[]): TransformedTask[] =>
        response.map((item) => ({
          id: item.id,
          name: item.description,
          details: item.comments,
          completed: item.status === 'הושלם',
        })),
    }),

    createTask: builder.mutation<void, {
      meeting_id: string;
      family_id: string;
      description: string;
      comments?: string;
    }>({
      query: (body) => ({
        url: 'tasks/createTask',
        method: 'POST',
        body: {
          ...body,
          status: 'בתהליך',
          original_meeting_id: null,
          completed_at: null,
        },
      }),
    }),

//     updateTask: builder.mutation<void, {
//       id: string;
//       meeting_id: string;
//       family_id: string;
//       description: string;
//       comments?: string;
//       status: 'הושלם' | 'בתהליך';
//     }>({
//       query: ({ id, ...body }) => ({
        
//         url: `tasks/updateTask/${id}`,
//         method: 'PUT',
//         body: {
//           ...body,
//           original_meeting_id: null,
//           completed_at: null,
//         },
//       }),
//     }),

updateTask: builder.mutation<void, {
  id: string;
  meeting_id: string;
  family_id: string;
  description: string;
  comments?: string;
  status: 'הושלם' | 'בתהליך';
}>( {
  query: ({ id, ...body }) => ({
    url: `tasks/updateTask/${id}`, // ⬅️ תקין אם baseUrl הוא /api
    method: 'put',
    body: {
      ...body,
      original_meeting_id: null,
      completed_at: null,
    },
  }),
}),


    // deleteTask: builder.mutation<void, { id: string }>({
    //   query: ({ id }) => ({
    //     url: `tasks/${id}`,
    //     method: 'DELETE',
    //   }),
    // }),
    deleteTask: builder.mutation<void, { id: string }>({
  query: ({ id }) => ({
    url: `tasks/deleteTask/${id}`, // מתאים לנתיב בשרת
    method: 'DELETE',
  }),
}),

  }),
  overrideExisting: false,
});

export const {
  useGetTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;
