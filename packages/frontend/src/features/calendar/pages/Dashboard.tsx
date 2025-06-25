import React from 'react';
import Calendar from '../components/Calendar';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">לוח שנה</h1>
      <Calendar
        onDayClick={(date) => alert(date)}
      />
    </div>
  );
};

export default Dashboard;