import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Button from "../components/UI/Button";
import { selectCurrentUser } from "../store/slices/authSlice";
import { useGetAllFamiliesQuery } from "../api/familyAPI";
import FamilySearch from "../components/FamilySearch";
import FamilyTable from "./FamilyTable";
import { Family } from "../../../shared/src/types/Family";
import { useNavigate } from 'react-router-dom';
import FamiliesMetThisMonth from "../components/FamiliesMetThisMonth";
const AdminDashboard = () => {
  const user = useSelector(selectCurrentUser);
  const navigate = useNavigate();
  const { data: families = [], isLoading } = useGetAllFamiliesQuery();
  const [filteredFamilies, setFilteredFamilies] = useState<Family[]>(families);

  useEffect(() => {
    setFilteredFamilies(families);
  }, [families]);

  return (
    <div className="p-6 min-h-screen font-sans bg-background text-text-main text-right">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold text-primary">שלום ל- {user?.name}</h1>
      </header>
      <div className="flex justify-end mb-6 gap-4">
        <div
          onClick={() => navigate(`/profile/${user?.id}`)}
          className="w-full md:w-64 h-31.5 px-4 flex flex-col items-center justify-center gap-3 rounded-2xl shadow-card bg-white text-green-700 hover:bg-green-50 transition cursor-pointer text-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0zm6 1a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="font-semibold text-sm">אזור אישי</span>
        </div>
        <div
          onClick={() => navigate('/settings')}
          className="w-full md:w-64 h-31.5 px-4 flex flex-col items-center justify-center gap-3 rounded-2xl shadow-card bg-white text-green-700 hover:bg-green-50 transition cursor-pointer text-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-8 h-8 text-green-700"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.065 2.573c.94 1.543-.827 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.065c-1.543.94-3.31-.827-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.065-2.573c-.94-1.543.827-3.31 2.37-2.37.996.608 2.296.07 2.573-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="font-semibold text-sm">הגדרות מערכת</span>
        </div>

      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-center">
        <div className="h-32 bg-background border border-border shadow-card rounded-xl flex items-center justify-center font-semibold text-center">
          מספר המשפחות שהתווספו<br />מתחילת שנה
        </div>
        <div className="h-32 bg-background border border-border shadow-card rounded-xl flex items-center justify-center font-semibold text-center">
          כמה משפחות היו בלווי מתחילת שנה
        </div>
        <div className="h-32 bg-background border border-border shadow-card rounded-xl flex items-center justify-center font-semibold text-center">
          רשימת משפחות חדשות שנפגשו החודש
        </div>
        <div className="h-32 bg-background border border-border shadow-card rounded-xl flex items-center justify-center font-semibold text-center p-6">
          <FamiliesMetThisMonth />
        </div>
      </div>
      <div className="mb-8 bg-background border border-border shadow-card rounded-xl p-4">
        <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:justify-between sm:items-center">
          <h2 className="text-lg font-semibold">רשימת מלווים</h2>
          <div className="flex gap-2 flex-col sm:flex-row sm:items-center sm:ml-auto">
            <input
              type="text"
              placeholder="חיפוש מלווה..."
              className="h-10 px-4 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button size="sm">הוספת מלווה</Button>
          </div>
        </div>
        <div className="h-32 bg-muted flex items-center justify-center rounded-xl text-gray-600">
          מקום לטבלת מלווים
        </div>
      </div>
      <div className="mb-8 bg-background border border-border shadow-card rounded-xl p-4">
        <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:justify-between sm:items-center">
          <h2 className="text-lg font-semibold">רשימת משפחות</h2>
          <div className="flex gap-2 flex-col sm:flex-row sm:items-center sm:ml-auto w-full sm:w-auto">
            <FamilySearch families={families} onSearchResultsChange={setFilteredFamilies} />
            <Button size="sm">יצירת משפחה חדשה</Button>
          </div>
        </div>
        {isLoading ? (
          <p className="text-center">טוען נתונים...</p>
        ) : filteredFamilies.length === 0 ? (
          <p className="text-center text-gray-500">לא נמצאו משפחות תואמות</p>
        ) : (
          <FamilyTable families={filteredFamilies} />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
