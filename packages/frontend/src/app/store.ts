import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../store/rootReducer';
import { baseApi } from './baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';
import {calendarApi} from '../features/calendar/calendarAPI'
export const store = configureStore({
  reducer: {
    ...rootReducer,
    [baseApi.reducerPath]: baseApi.reducer,
    [calendarApi.reducerPath]: calendarApi.reducer,
  },
middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware()
    .concat(baseApi.middleware)
    .concat(calendarApi.middleware)
});
