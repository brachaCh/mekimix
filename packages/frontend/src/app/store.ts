import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../store/rootReducer';
import { baseApi } from './baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';

export const store = configureStore({
  reducer: {
    ...rootReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});
