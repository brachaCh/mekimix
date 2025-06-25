import { combineReducers } from '@reduxjs/toolkit';
import dashboardSliceReducer from "./slices/dashboardSlice"
import { baseApi } from '../app/baseApi';


 const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer, 
  dashboard: dashboardSliceReducer,
});

export default rootReducer;

