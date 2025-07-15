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
      query: ({ meetingId }) => `tasks/getTasks?meetingId=${meetingId}`,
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
          originalMeetingId: null,
          completedAt: null,
        },
      }),
    }),

    updateTask: builder.mutation<void, {
      id: string;
      meeting_id: string;
      familyId: string;
      description: string;
      comments?: string;
      status: 'הושלם' | 'בתהליך' | 'pending';
    }>({
      query: ({ id, ...body }) => ({
        url: `tasks/updateTask/${id}`,
        method: 'PUT',
        body: {
          ...body,
          originalMeetingId: null,
          completedAt: null,
        },
      }),
    }),

    deleteTask: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `tasks/${id}`,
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
