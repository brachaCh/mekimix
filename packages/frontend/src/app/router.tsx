import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import UserProfile from '../pages/UserProfile';
import Calendar from '../features/calendar/components/Calendar';
import MeetingHistoryPage from '../pages/MeetingHistoryPage';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login />} />
      <Route path="/profile/:id" element={<UserProfile />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/meeting-history/:familyId" element={<MeetingHistoryPage />} />
    </Routes>
  );
};

export default Router;
