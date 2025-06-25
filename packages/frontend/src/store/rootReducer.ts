import { combineReducers } from '@reduxjs/toolkit';
import dashboardSliceReducer from "./slices/dashboardSlice"
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד!
   calendarFilters: calendarFiltersReducer,
 dashboard: dashboardSliceReducer,

 
});

export default rootReducer;

