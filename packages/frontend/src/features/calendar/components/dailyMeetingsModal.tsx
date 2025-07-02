import React from 'react';
import { format } from 'date-fns';
import { useGetMeetingsByMonthQuery } from '../calendarAPI';
import { Meeting } from '../../../../../shared/src/types/Meeting';

type Props = {
  date: Date;
  mentorId: string;
  isOpen: boolean;
  onClose: () => void;
};

const DailyMeetingsModal: React.FC<Props> = ({ date, mentorId, isOpen, onClose }) => {
  const monthStr = format(date, 'yyyy-MM');

  const { data: monthMeetings = [], isLoading, isError } = useGetMeetingsByMonthQuery(
    { mentorId, month: monthStr },
    { skip: !isOpen }
  );

  if (!isOpen) return null;

  const formattedDate = format(date, 'yyyy-MM-dd');

  const meetingsForDay = monthMeetings.filter(meeting => meeting.date.startsWith(formattedDate));

  return (
    <>
      <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-xl w-[90%] max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
          <h2 className="text-xl font-bold mb-4">
            פגישות ליום {date.toLocaleDateString('he-IL')}
          </h2>

          <button className="text-sm text-blue-500 mb-4" onClick={onClose}>
            סגור
          </button>

          {isLoading ? (
            <p>טוען פגישות...</p>
          ) : isError ? (
            <p>שגיאה בטעינת הפגישות.</p>
          ) : meetingsForDay.length === 0 ? (
            <p>אין פגישות ליום זה.</p>
          ) : (
            <ul className="space-y-3">
              {meetingsForDay.map((meeting: Meeting) => (
                <li key={meeting.id} className="border rounded p-3 shadow-sm">
                  <div className="font-semibold mb-1">
                    פגישה #{meeting.meetingNumber} • מיקום: {meeting.location}
                  </div>
                  <div className="text-sm text-gray-600">
                    שעת התחלה:{' '}
                    {new Date(meeting.date).toLocaleTimeString('he-IL', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    משתתפים: {meeting.attendees.join(', ')}
                  </div>
                  {meeting.recommendations && (
                    <div className="text-gray-700 text-sm mt-2">
                      <strong>המלצות:</strong> {meeting.recommendations}
                    </div>
                  )}
                  {meeting.nextMeetingDate && (
                    <div className="text-gray-500 text-sm mt-1">
                      פגישה הבאה:{' '}
                      {new Date(meeting.nextMeetingDate).toLocaleDateString('he-IL')}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default DailyMeetingsModal;
