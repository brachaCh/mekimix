import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
import familiesReducer from '../store/slices/familiesSlice';
import currentMeetingReducer from "./slices/meetingsSlice";

const rootReducer = combineReducers({
  families: familiesReducer,
  currentMeeting: currentMeetingReducer,
  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד!
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;
