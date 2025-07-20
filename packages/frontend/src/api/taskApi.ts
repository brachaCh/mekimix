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

    // ← פונקציה חדשה
    getOpenTasksByFamily: builder.query<TransformedTask[], { familyId: string }>({
      query: ({ familyId }) => `tasks/getOpenTasksByFamily?family_id=${familyId}`,
      transformResponse: (response: Task[]): TransformedTask[] =>
        response.map((item) => ({
          id: item.id,
          name: item.description,
          details: item.comments,
          completed: item.status === 'הושלם',
        })),
      providesTags: ['Task'], // נוסיף tag חדש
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
      invalidatesTags: ['Task'], // נוסיף invalidation
    }),

    updateTask: builder.mutation<void, {
      id: string;
      meeting_id: string;
      family_id: string;
      description: string;
      comments?: string;
      status: 'הושלם' | 'בתהליך';
    }>({
      query: ({ id, ...body }) => ({
        url: `tasks/updateTask/${id}`,
        method: 'put',
        body: {
          ...body,
          original_meeting_id: null,
          completed_at: null,
        },
      }),
      invalidatesTags: ['Task'], // נוסיף invalidation
    }),

    deleteTask: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `tasks/deleteTask/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Task'], // נוסיף invalidation
    }),

  }),
  overrideExisting: false,
});

export const {
  useGetTasksQuery,
  useGetOpenTasksByFamilyQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;
