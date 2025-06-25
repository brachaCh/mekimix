
import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
import calendarFiltersReducer from '../store/slices/calendarFiltersSlice';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד!
   calendarFilters: calendarFiltersReducer,


});

export default rootReducer;
