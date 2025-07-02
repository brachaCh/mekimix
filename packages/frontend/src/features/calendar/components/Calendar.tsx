
import React from 'react';
import { format, getDate } from 'date-fns';
import { he } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCalendar } from '../hook/useCalendar';
import { useGetMeetingsByMonthQuery } from '../calendarAPI';

const mentorId = '170532c7-898e-43ca-b4c3-43f210a12353';

const WEEKDAYS_HEBREW = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
const COLORS = ['#90cdf4', '#48bb78', '#63b3ed', '#38a169', '#bee3f8', '#9ae6b4'];

const Calendar = () => {
  const {
    currentDate,
    daysInCalendar,
    goToNextMonth,
    goToPrevMonth,
  } = useCalendar();

  const monthStr = format(currentDate, 'yyyy-MM');
  const { data: monthMeetings = [], isLoading } = useGetMeetingsByMonthQuery({ mentorId, month: monthStr });

  const hendelOnDayClick = (date: Date) => {
    alert(format(date, 'yyyy-MM-dd'));
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <button onClick={goToPrevMonth}>
          <ChevronLeft className="w-6 h-6 text-gray-700 hover:text-black" />
        </button>
        <h2 className="text-2xl font-bold">
          {format(currentDate, 'MMMM yyyy', { locale: he })}
        </h2>
        <button onClick={goToNextMonth}>
          <ChevronRight className="w-6 h-6 text-gray-700 hover:text-black" />
        </button>
      </div>

      <div className="grid grid-cols-7 border border-gray-300 rounded-t-md">
        {WEEKDAYS_HEBREW.map((day, index) => (
          <div
            key={index}
            className="text-center py-3 font-medium border-b border-gray-300 bg-gray-100 text-gray-600"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border-l border-r border-gray-300">
        {daysInCalendar.map(({ date, isCurrentMonth }, index) => {
          const meetingsForDay = monthMeetings.filter(
            meeting => meeting.date.startsWith(format(date, 'yyyy-MM-dd'))
          );

          return (
            <div
              key={index}
              onClick={() => isCurrentMonth && hendelOnDayClick(date)}
              className={`h-24 border-b border-r border-gray-300 p-2 cursor-pointer text-center transition
                ${isCurrentMonth ? '' : 'text-gray-200 bg-gray-50 cursor-default'}
                hover:bg-blue-50`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'start',
                overflowY: 'auto',
                maxHeight: '5.5rem',
              }}
            >
              <div className="text-lg font-semibold">
                {isCurrentMonth ? getDate(date) : ''}
              </div>

              {meetingsForDay.map((meeting, i) => {
                const dateWithOffset = new Date(new Date(meeting.date).getTime() - 3 * 60 * 60 * 1000);

                return (
                  <div
                    key={meeting.id}
                    title={format(dateWithOffset, 'HH:mm')}
                    style={{
                      backgroundColor: COLORS[i % COLORS.length],
                      marginTop: i === 0 ? '0.25rem' : '0.1rem',
                      width: '52px',
                      height: '22px',
                      borderRadius: '5px',
                      color: 'white',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      lineHeight: '22px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      cursor: 'default',
                      flexShrink: 0,
                    }}
                  >
                    {format(dateWithOffset, 'HH:mm')}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
