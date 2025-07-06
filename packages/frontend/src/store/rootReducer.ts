import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from './slices/currentMeetingSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';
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
