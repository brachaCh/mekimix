import React from 'react';
import ChartCard from '../components/ChartCard';
import StatusList from '../components/StatusList';
import FamilySpendingPie from '../charts/FamilySpendingPie';
import IncomeVsExpenses from '../charts/IncomeVsExpenses';
const MentorDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">לוח בקרה למנחה</h1>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-100 p-4 rounded shadow-sm">
          כאן תוצג אזור הגרפים של המנחה.
          <ChartCard title="חלוקת הוצאות משפחתיות">
            <FamilySpendingPie />
            <IncomeVsExpenses/>
          </ChartCard>
        </div>
      </section>
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">סטטוסים</h2>
        <div className="bg-gray-100 p-4 rounded shadow-sm">
          כאן תוצג סטטוסים של המנחה.
          <StatusList />
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">רשימת משימות</h2>
        <div className="bg-gray-100 p-4 rounded shadow-sm">
          כאן תוצג רשימת המשימות של המנחה.
        </div>
      </section>
    </div>
  );
};
export default MentorDashboard;