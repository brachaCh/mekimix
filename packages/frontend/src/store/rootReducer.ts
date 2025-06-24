import { combineReducers } from '@reduxjs/toolkit';
import currentMeetingReducer from "./slices/meetingsSlice";
import { baseApi } from '../app/baseApi';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
   currentMeeting: currentMeetingReducer
});

export default rootReducer;
