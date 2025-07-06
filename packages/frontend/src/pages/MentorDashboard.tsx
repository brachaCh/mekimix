import React from 'react';
import ChartCard from '../components/ChartCard';
import StatusList from '../components/StatusList';
import FamilySpendingPie from '../charts/FamilySpendingPie';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';

const chartData = [
  {
    title: 'חלוקת הוצאות משפחתיות',
    component: <FamilySpendingPie />,
  },
  {
    title: 'הכנסות מול הוצאות',
    component: <IncomeVsExpenses />,
  },
];

const MentorDashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen text-right font-sans">

      <header className="text-center mb-6">
        <h1 className="text-2xl font-bold">שלום ל- (שם המנטור)</h1>
      </header>

      <div className="flex justify-start mb-6">
        <div className="w-40 h-16 bg-white shadow rounded flex items-center justify-center font-semibold">
          אזור אישי
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 text-center">
        <div className="bg-white p-4 shadow rounded h-32 flex items-center justify-center">
          מקום ליומן אישי
        </div>
        <div className="bg-white p-4 shadow rounded h-32 flex items-center justify-center">
          מקום להתראות
        </div>
        <div className="bg-white p-4 shadow rounded h-32 flex items-center justify-center">
          מקום למספר משימות פתוחות
        </div>
        <div className="bg-white p-4 shadow rounded h-32 flex items-center justify-center">
          מקום לרשימת משפחות שלא נפגשו
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="w-52 h-12 bg-white shadow rounded flex items-center justify-center">
          מקום לכפתור "יצירת משפחה חדשה"
        </div>
        <div className="w-full md:w-1/3 h-12 bg-white shadow rounded flex items-center justify-center">
          מקום לחיפוש משפחה
        </div>
      </div>

      <div className="bg-white shadow rounded p-6 text-center text-gray-500 h-40 flex items-center justify-center">
        מקום לטבלה של משפחות
      </div>
    </div>

  );
};

export default MentorDashboard;
