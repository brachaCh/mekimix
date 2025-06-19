import { combineReducers } from "@reduxjs/toolkit";
import currentMeetingReducer from "./slices/meetingsSlice";

const rootReducer = () => {
  return combineReducers({
     currentMeeting: currentMeetingReducer,
  });
};

export default rootReducer;
