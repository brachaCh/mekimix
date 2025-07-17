import { combineReducers } from '@reduxjs/toolkit';
import meetingsReducer from './slices/meetingsSlice';
import dashboardSliceReducer from './slices/dashboardSlice';
import calendarFiltersReducer from './slices/calendarFiltersSlice';
import calendarReducer from './slices/calendarSlice';
import authReducer from '../store/slices/authSlice';
import { baseApi } from '../app/baseApi';
import { calendarApi } from '../features/calendar/calendarAPI';

console.log('🔍 meetingsReducer imported:', meetingsReducer);

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  [calendarApi.reducerPath]: calendarApi.reducer,
  calendarFilters: calendarFiltersReducer,
  dashboard: dashboardSliceReducer,
  meetings: meetingsReducer,
  calendar: calendarReducer,
  auth: authReducer,
});

console.log('🔍 rootReducer created with keys:', Object.keys(rootReducer));

export default rootReducer;