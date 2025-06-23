import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from "./slices/meetingsSlice";
import { baseApi } from '../app/baseApi';

const rootReducer = combineReducers({
  currentMeeting: currentMeetingReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export default rootReducer;
