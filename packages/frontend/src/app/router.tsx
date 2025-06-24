import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import StatusList from '../components/StatusList'; 

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
         {/* ניתוב אוטומטי לשורת הסטטוס */}
      <Route path="/" element={<Navigate to="/status" />} />

      {/* תצוגת סטטוס - עיקרית */}
      <Route path="/status" element={<StatusList />} />

      {/* הצגה גם ב-login, אם צריך לבדיקה זמנית */}
      <Route path="/login" element={<StatusList />} />
    </Routes>
  );
};

export default Router;
