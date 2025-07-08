import React from 'react';
import Calendar from '../components/Calendar';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Calendar />
    </div>
  );
};

export default Dashboard;
