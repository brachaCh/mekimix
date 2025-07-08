import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import UserProfile from '../pages/UserProfile';
import Calendar from '../features/calendar/components/Calendar';
import MentorDashboard from '../pages/MentorDashboard';
import AdminDashboard from '../pages/AdminDashboard';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
      <Route path="/profile/:id" element={<UserProfile />} /> 
      <Route path="/calendar" element={<Calendar />} /> 
      <Route path="/AdminDashboard" element={<AdminDashboard />} />
      <Route path="/MentorDashboard" element={<MentorDashboard/>} />
    </Routes>
  );
};

export default Router;

