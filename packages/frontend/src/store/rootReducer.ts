
import dashboardSliceReducer from "./slices/dashboardSlice"
import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
 const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד!
 dashboard: dashboardSliceReducer,
});

export default rootReducer;