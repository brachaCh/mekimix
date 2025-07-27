import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePreviousMeetings } from "../features/meetings/hooks/usePreviousMeetings";
import type { Meeting } from "../../../shared/src/types/Meeting";
import MeetingDateSearch from "../components/MeetingDateSearch";
import { useDeleteMeetingMutation } from "../api/MeetingsApi";

interface MeetingHistoryProps {
  familyId: string;
}

const MeetingHistory: React.FC<MeetingHistoryProps> = ({ familyId }) => {
  const navigate = useNavigate();
  const [inputDate, setInputDate] = useState("");
  const [filterDate, setFilterDate] = useState<string | undefined>(undefined);
  const [deleteMeeting] = useDeleteMeetingMutation();


  useEffect(() => {
    if (inputDate.length === 10) {
      const handler = setTimeout(() => {
        setFilterDate(inputDate);
      }, 500);
      return () => clearTimeout(handler);
    } else {
      setFilterDate(undefined);
    }
  }, [inputDate]);

  const handleDelete = async (id: string) => {
    if (window.confirm("האם אתה בטוח שברצונך למחוק את הפגישה?")) {
      try {
        await deleteMeeting(id).unwrap();
        alert("הפגישה נמחקה בהצלחה");
      } catch (error) {
        alert("שגיאה במחיקת הפגישה");
        console.error("Delete failed:", error);
      }
    }
  };


  const { data, isLoading, isError } = usePreviousMeetings(familyId, filterDate);
  const meetings = (data ?? []) as Meeting[];
  const shouldShowNoResults = filterDate !== undefined && meetings.length === 0;
  const shouldShowIncompleteDateMessage = inputDate.length > 0 && inputDate.length < 10;

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-xl font-bold mb-4 text-right">היסטוריית פגישות</h2>

      {/* קומפוננטת חיפוש לפי תאריך */}
      <MeetingDateSearch
        value={inputDate}
        onDateSelect={setInputDate}
      />

      {shouldShowIncompleteDateMessage && (
        <p className="text-center text-gray-500 mt-2">אנא השלם את התאריך</p>
      )}

      {isLoading ? (
        <p className="text-center text-blue-500 mt-4">טוען פגישות...</p>
      ) : isError ? (
        <p className="text-center text-red-500 mt-4">שגיאה בטעינת הפגישות.</p>
      ) : shouldShowNoResults ? (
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
            {meetings.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  לא נמצאו פגישות קודמות.
                </td>
              </tr>
            ) : (
              meetings.map((meeting) => (
                <tr
                  key={meeting.id}
                  className="border-t hover:bg-gray-50 transition"
                >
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
                      onClick={() => alert("עריכה טרם מומשה")}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                    >
                      עריכה
                    </button>
                    <button
                      onClick={() => handleDelete(meeting.id)}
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
