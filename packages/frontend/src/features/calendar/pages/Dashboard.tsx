import React from 'react';
import Calendar from '../components/Calendar';
import CalendarFilters from '../../../components/CalendarFilters';


const Dashboard: React.FC = () => {
  return (
    <div className="  w-[1200px] mx-auto">
      <div className="mt-[10px] mb-6 flex justify-center">
        <CalendarFilters />
      </div>
      <Calendar />
    </div>
  );}
 export default Dashboard;