import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import UserProfile from '../pages/UserProfile';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
       <Route path="/profile/:id" element={<UserProfile />} /> 
    </Routes>
  );
};

export default Router;


