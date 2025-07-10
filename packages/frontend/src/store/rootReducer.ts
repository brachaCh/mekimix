import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from './slices/meetingsSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';
import { baseApi } from '../app/baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';
import { notificationApi } from '../features/notifications/notificationsAPI';
import notificationsReducer from './slices/notificationsSlice';


const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
   [notificationApi.reducerPath]: notificationApi.reducer,
  [calendarApi.reducerPath]: calendarApi.reducer,
  calendarFilters: calendarFiltersReducer,
  dashboard: dashboardSliceReducer,
  currentMeeting: currentMeetingReducer,
  calendar: calendarReducer,
   notifications: notificationsReducer, 
});

export default rootReducer;
