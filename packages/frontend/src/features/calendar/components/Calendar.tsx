import React from 'react';
import { format, isSameMonth, getDate } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCalendar } from '../hook/useCalendar';

const Calendar= () => {
  const {
    currentDate,
    daysInCalendar,
    goToNextMonth,
    goToPrevMonth,
  } = useCalendar();
 
  const hendelOnDayClick=(date:Date)=>{
    alert(date)
  }     

  const WEEKDAYS_HEBREW = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <button onClick={goToPrevMonth}>
          <ChevronLeft className="w-6 h-6 text-gray-700 hover:text-black" />
        </button>
        <h2 className="text-2xl font-bold">{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={goToNextMonth}>
          <ChevronRight className="w-6 h-6 text-gray-700 hover:text-black" />
        </button>
      </div>

      <div className="grid grid-cols-7 border border-gray-300 rounded-t-md">
        {WEEKDAYS_HEBREW.map((day:string, index) => (
          <div
            key={index}
            className="text-center py-3 font-medium border-b border-gray-300 bg-gray-100 text-gray-600"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border-l border-r border-gray-300">
        {daysInCalendar.map(({ date, isCurrentMonth }, index) => (
          <div
            key={index}
            onClick={() => hendelOnDayClick?.(date)}
            className={`
              h-24 border-b border-r border-gray-300 p-2 text-center cursor-pointer transition
              ${isCurrentMonth ? '' : 'text-gray-400'}
              hover:bg-blue-50
            `}
          >
            <div className="text-lg font-semibold">{getDate(date)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;