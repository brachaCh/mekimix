
import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';
import meetingsReducer from './slices/meetingsSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    [calendarApi.reducerPath]: calendarApi.reducer,
    calendarFilters: calendarFiltersReducer,
    dashboard: dashboardSliceReducer,
    currentMeeting: meetingsReducer,
    calendar: calendarReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, calendarApi.middleware),
});

console.log('🔍 Store created with state keys:', Object.keys(store.getState()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
