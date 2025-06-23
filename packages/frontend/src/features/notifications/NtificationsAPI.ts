import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Notification } from '../../../../shared/src/types/Notification';

export const NotificationApi = createApi({
  reducerPath: 'notificationApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3001/api/notifications',
  }),
  tagTypes: ['Notification'],
  endpoints: (builder) => ({
    getAllNotifications: builder.query<Notification[], void>({
      query: () => '/',
      providesTags: ['Notification'],
    }),
    getNotificationById: builder.query<Notification, string>({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'Notification', id }],
    }),
    addNotification: builder.mutation<Notification, Partial<Notification>>({
      query: (newNotification) => ({
        url: '/',
        method: 'POST',
        body: newNotification,
      }),
      invalidatesTags: ['Notification'],
    }),
    updateNotification: builder.mutation<Notification, { id: string; updates: Partial<Notification> }>({
      query: ({ id, updates }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Notification', id }],
    }),
    deleteNotification: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Notification', id }],
    }),
  }),
});
export const {
  useGetAllNotificationsQuery,
  useGetNotificationByIdQuery,
  useAddNotificationMutation,
  useUpdateNotificationMutation,
  useDeleteNotificationMutation,
} = NotificationApi;
