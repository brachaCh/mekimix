import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePreviousMeetings } from "../features/meetings/hooks/usePreviousMeetings";
import type { Meeting } from "../../../shared/src/types/Meeting";

interface MeetingHistoryProps {
  familyId: string;
}

const MeetingHistory: React.FC<MeetingHistoryProps> = ({ familyId }) => {
  const navigate = useNavigate();
  const { data, isLoading, isError } = usePreviousMeetings(familyId);
  const meetings = (data ?? []) as Meeting[];
  const [searchDate, setSearchDate] = useState<string>("");

  const filteredMeetings = searchDate
    ? meetings.filter((m) =>
        new Date(m.date).toISOString().slice(0, 10).startsWith(searchDate)
      )
    : meetings;

  if (isLoading) {
    return <p className="text-center text-blue-500 mt-4">טוען פגישות...</p>;
  }
  if (isError) {
    return <p className="text-center text-red-500 mt-4">שגיאה בטעינת הפגישות.</p>;
  }

  const handleEditMeeting = (meetingId: string) => {
    navigate(`/edit-meeting/${meetingId}`);
  };

  const shouldShowNoResults = searchDate && filteredMeetings.length === 0;

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-xl font-bold mb-4 text-right">היסטוריית פגישות</h2>
      <input
        type="date"
        value={searchDate}
        onChange={(e) => setSearchDate(e.target.value)}
        className="w-full max-w-xs rounded-xl px-4 py-2 mb-4 
             bg-white text-text-main text-base font-sans 
             border border-border shadow-sm 
             focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {shouldShowNoResults ? (
        <p className="text-center text-gray-500 mt-4">לא נמצאו פגישות בתאריך הזה.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-300 rounded-md shadow">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 text-right">מס׳ פגישה</th>
              <th className="px-4 py-2 text-right">תאריך</th>
              <th className="px-4 py-2 text-right">מיקום</th>
              <th className="px-4 py-2 text-right">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {filteredMeetings.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  לא נמצאו פגישות קודמות.
                </td>
              </tr>
            ) : (
              filteredMeetings.map((meeting) => (
                <tr key={meeting.id} className="border-t hover:bg-gray-50 transition">
                  <td className="px-4 py-2 text-center">{meeting.meeting_number}</td>
                  <td className="px-4 py-2 text-center">
                    {new Date(meeting.date).toLocaleDateString("he-IL")}
                  </td>
                  <td className="px-4 py-2 text-center">{meeting.location}</td>
                  <td className="px-4 py-2 text-center space-x-2 space-x-reverse">
                    <button
                      onClick={() => navigate(`/meetings/${meeting.id}`)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                    >
                      צפייה
                    </button>
                    <button
                      onClick={() => handleEditMeeting(meeting.id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                    >
                      עריכה
                    </button>
                    <button
                      onClick={() => alert("מחיקה טרם מומשה")}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      מחיקה
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MeetingHistory;
