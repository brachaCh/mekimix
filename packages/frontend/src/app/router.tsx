import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MentorDashboard from '../pages/MentorDashboard';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';
const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/mentor-dashboard" element={<MentorDashboard />} />
<Route path="/income-vs-expenses" element={<IncomeVsExpenses />} />
      {/* Add more routes as needed */}
      {/* Example: <Route path="/some-page" element={<SomePage />} /> */}
      {/* Redirect to login if no route matches */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default Router;
