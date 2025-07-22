import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';
import MeetingsPage from '../pages/MeetingsPage';
import UserProfile from '../pages/UserProfile';
import Calendar from '../features/calendar/components/Calendar';
import { MentorsTable } from '../components/MentorsTable';
import FamilyProfile from '../pages/FamilyProfile';
import MentorDashboard from '../pages/MentorDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import MeetingHistoryPage from '../pages/MeetingHistoryPage';
import Login from '../pages/Login';
import NewMeetingButton from '../components/NewMeetingButton';
import MeetingForm from '../components/MeetingForm';
import NotificationList from '../components/NotificationList';
import AddFamilySection from '../components/AddFamilySection';
import MentorSearch from '../components/MentorSearch';
import FamilyDashboard from '../pages/FamilyDashboard';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/mentorsTable' element={<MentorsTable/>}/>
      <Route path="/families/:id" element={<FamilyProfile />} />
      <Route path="/familiess" element={<FamilyDashboard />} />
      <Route path="/profile/:id" element={<UserProfile />} /> 
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/mentor-dashboard" element={<MentorDashboard />} />
      <Route path="/calendar" element={<Calendar />} /> 
      <Route path="*" element={<Navigate to="/login" />} />
      <Route path="/income-vs-expenses" element={<IncomeVsExpenses />} /> 
      <Route path="/meetings" element={<MeetingsPage />} /> 
      <Route path="/meeting-history/:familyId" element={<MeetingHistoryPage />} />
      <Route path="/meeting-form" element={<MeetingForm />} />
      <Route path="/new-meeting" element={<NewMeetingButton />} />
      <Route path="/notification" element={<NotificationList />} />
      <Route path='/add-family' element={<AddFamilySection/>} />
      <Route path="/search" element={<MentorSearch />} />
    </Routes>
  );
};

export default Router;
