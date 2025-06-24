
import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../app/baseApi';
import familiesReducer from '../store/slices/familiesSlice';

const rootReducer = combineReducers({
    families: familiesReducer,

  [baseApi.reducerPath]: baseApi.reducer, // חשוב מאוד!
 

});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;

