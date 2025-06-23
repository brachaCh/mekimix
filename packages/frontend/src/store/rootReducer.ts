import { combineReducers } from "@reduxjs/toolkit";
import { baseApi } from '../app/baseApi';
import dashboardSliceReducer from "./slices/dashboardSlice"
const rootReducer = () => {
  return combineReducers({
  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד! 
  dashboard: dashboardSliceReducer,
  });
};

export default rootReducer;
