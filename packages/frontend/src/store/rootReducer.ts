import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
import currentMeetingReducer from "./slices/meetingsSlice";
import dashboardSliceReducer from "./slices/dashboardSlice";

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  currentMeeting: currentMeetingReducer,
  dashboard: dashboardSliceReducer,
});

export default rootReducer;