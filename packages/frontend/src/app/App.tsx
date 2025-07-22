import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Router from './router';
import PdfGenerator from '../utils/generatePdf';
import MeetingForm from '../components/MeetingForm';

const App = () => {
  return (
    <BrowserRouter>
      <PdfGenerator />
    </BrowserRouter>
  );
};

export default App;



