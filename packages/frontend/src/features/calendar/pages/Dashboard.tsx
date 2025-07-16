import React from 'react';
import Calendar from '../components/Calendar';
import CalendarFilters from '../../../components/CalendarFilters';


const Dashboard: React.FC = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-6 flex justify-center">
        <CalendarFilters />
       </div>
      <Calendar />
    </div>
  );}
 export default Dashboard;