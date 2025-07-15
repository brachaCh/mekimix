import rootReducer from '../store/rootReducer';
import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';
import { notificationApi } from '../features/notifications/notificationsAPI';
import notificationsReducer from '../store/slices/notificationsSlice';
export const store = configureStore({
  reducer: {
    ...rootReducer,
     notifications: notificationsReducer,
    [baseApi.reducerPath]: baseApi.reducer,
    [calendarApi.reducerPath]: calendarApi.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
  },
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(baseApi.middleware)
      .concat(notificationApi.middleware)
      .concat(calendarApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;