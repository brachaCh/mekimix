import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import UserProfile from '../pages/UserProfile';
import Calendar from '../features/calendar/components/Calendar';
import { MentorsTable } from '../components/MentorsTable';
import FamilyProfile from '../pages/FamilyProfile';

const Router = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/> */}
       <Route path="/" element={<Navigate to="/mentorsTable" />} />
      <Route path='/mentorsTable' element={<MentorsTable/>}/>
           {/* <Route path="/" element={<Navigate to="/family" />} />
      <Route path='/family/:id' element={<FamilyProfile/>}/> */}
      <Route path="/profile/:id" element={<UserProfile />} /> 
      <Route path="/calendar" element={<Calendar />} /> 
    </Routes>
  );
};

export default Router;

