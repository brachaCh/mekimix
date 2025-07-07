import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import MeetingsPage from '../pages/MeetingsPage';



const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
      
      <Route path="/meetings" element={<MeetingsPage />} /> 
    </Routes>
  );
};

export default Router;


