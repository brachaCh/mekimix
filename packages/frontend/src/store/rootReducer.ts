import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from "./slices/meetingsSlice";
import dashboardSliceReducer from "./slices/dashboardSlice";
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';
import { calendarApi } from '../api/calendarApi';

const rootReducer = combineReducers({
[baseApi.reducerPath]: baseApi.reducer,
calendarFilters: calendarFiltersReducer,
[calendarApi.reducerPath]: calendarApi.reducer, 
dashboard: dashboardSliceReducer,
currentMeeting: currentMeetingReducer,
});

export default rootReducer;
