import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Router from './router';
import HomePage from '../components/HomePage';

const App = () => {
  return (
    <BrowserRouter>
       <HomePage/>
    </BrowserRouter>
  );
};

export default App;
