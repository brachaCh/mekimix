import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MentorDashboard from '../pages/MentorDashboard';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';
import MeetingsPage from '../pages/MeetingsPage';
import UserProfile from '../pages/UserProfile';
import Calendar from '../features/calendar/components/Calendar';
import MeetingHistoryPage from '../pages/MeetingHistoryPage';
import Login from '../pages/Login';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile/:id" element={<UserProfile />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/mentor-dashboard" element={<MentorDashboard />} />
      <Route path="/income-vs-expenses" element={<IncomeVsExpenses />} /> 
      <Route path="*" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
      <Route path="/meetings" element={<MeetingsPage />} /> 
      <Route path="/profile/:id" element={<UserProfile />} /> 
      <Route path="/calendar" element={<Calendar />} /> 
      <Route path="/meeting-history/:familyId" element={<MeetingHistoryPage />} />

    </Routes>
  );
};

export default Router;
