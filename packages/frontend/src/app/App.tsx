import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Router from './router';
import ChangePasswordSection from '../features/users/ChangePasswordSection';
// import ChangePasswordSection from '../components/changePasswordSection';

const App = () => {
  return (
    <BrowserRouter>
    <ChangePasswordSection userId={''}/>
    </BrowserRouter>
  );
};

export default App;
