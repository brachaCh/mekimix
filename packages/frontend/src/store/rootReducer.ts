import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from './slices/meetingsSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';
import { baseApi } from '../app/baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  [calendarApi.reducerPath]: calendarApi.reducer,
  calendarFilters: calendarFiltersReducer,
  dashboard: dashboardSliceReducer,
  currentMeeting: currentMeetingReducer,
  calendar: calendarReducer,
});

export default rootReducer;
