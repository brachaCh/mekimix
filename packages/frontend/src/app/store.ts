import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../store/rootReducer';
import { baseApi } from './baseApi';
import { usersApi } from '../features/users/usersAPI';      

export const store = configureStore({
  reducer: {
    ...rootReducer,
    [baseApi.reducerPath]: baseApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,  
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware), 
});
