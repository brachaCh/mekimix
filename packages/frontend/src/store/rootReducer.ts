// rootReducer.ts
import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from './slices/currentMeetingSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  calendarFilters: calendarFiltersReducer,
  dashboard: dashboardSliceReducer,
  currentMeeting: currentMeetingReducer,
  calendar: calendarReducer,
});

export default rootReducer;
