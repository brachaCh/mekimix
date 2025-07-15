import { combineReducers } from '@reduxjs/toolkit';
import meetingsReducer from './slices/meetingsSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';
import { baseApi } from '../app/baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';
import authReducer from '../store/slices/authSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  [baseApi.reducerPath]: baseApi.reducer,
  [calendarApi.reducerPath]: calendarApi.reducer,
  calendarFilters: calendarFiltersReducer,
  dashboard: dashboardSliceReducer,
  currentMeeting: meetingsReducer,
  calendar: calendarReducer,
});

export default rootReducer;