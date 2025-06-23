import { combineReducers } from "@reduxjs/toolkit";
import dashboardSliceReducer from "./slices/dashboardSlice"
const rootReducer = () => {
  return combineReducers({
  dashboard: dashboardSliceReducer,
  });
};

export default rootReducer;
