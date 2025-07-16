import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Router from './router';
import FamilyDashboard from '../pages/FamilyDashboard';

const App = () => {
  return (
    <BrowserRouter>
    <FamilyDashboard/>
    </BrowserRouter>
  );
};

export default App;



