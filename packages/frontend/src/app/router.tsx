import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';
import MeetingsPage from '../pages/MeetingsPage';
import UserProfile from '../pages/UserProfile';
import MentorDashboard from '../pages/MentorDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import MeetingHistoryPage from '../pages/MeetingHistoryPage';
import Login from '../pages/Login';
import Dashboard from '../features/calendar/pages/Dashboard';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
      <Route path="/profile/:id" element={<UserProfile />} /> 
      <Route path="/calendar" element={<Dashboard />} /> 
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/mentor-dashboard" element={<MentorDashboard />} />
      <Route path="*" element={<Navigate to="/login" />} />
      <Route path="/income-vs-expenses" element={<IncomeVsExpenses />} /> 
      <Route path="/meetings" element={<MeetingsPage />} /> 
      <Route path="/meeting-history/:familyId" element={<MeetingHistoryPage />} />
    </Routes>
  );
};

export default Router;
