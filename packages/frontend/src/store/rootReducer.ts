import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from "./slices/meetingsSlice";
import dashboardSliceReducer from "./slices/dashboardSlice";
import { baseApi } from '../app/baseApi';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  currentMeeting: currentMeetingReducer,
  dashboard: dashboardSliceReducer,
});

export default rootReducer;
