import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from "./slices/meetingsSlice";
import dashboardSliceReducer from "./slices/dashboardSlice";
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';

const rootReducer = combineReducers({
[baseApi.reducerPath]: baseApi.reducer,
calendarFilters: calendarFiltersReducer,
dashboard: dashboardSliceReducer,
currentMeeting: currentMeetingReducer,
});

export default rootReducer;
