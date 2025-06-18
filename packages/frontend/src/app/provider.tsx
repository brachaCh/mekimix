import React from 'react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import store from '../store';
import App from './App';

const queryClient = new QueryClient();

const AppProvider = () => {
  return (
    // <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    // </Provider>
  );
};

export default AppProvider;
