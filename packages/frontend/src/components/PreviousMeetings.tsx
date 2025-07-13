import React, { useState } from "react";
import meetingAPI from "../features/meetings/meetingAPI";
import { Meeting } from '../../../shared/src/types/Meeting'; 

interface PreviousMeetingsProps {
  meetings: Meeting[];
  refreshMeetings: () => Promise<void>;
  onUpdateMeeting: (id: string, updatedData: Partial<Meeting>) => Promise<void>;
}

const PreviousMeetings: React.FC<PreviousMeetingsProps> = ({ meetings, refreshMeetings, onUpdateMeeting }) => {
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);

  const handleSave = async (updatedMeeting: Meeting) => {
    try {
      await onUpdateMeeting(updatedMeeting.id, updatedMeeting);
      setEditingMeeting(null);
      await refreshMeetings();
    } catch {
      alert("שגיאה בעדכון הפגישה");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await meetingAPI.deleteMeeting(id);
      await refreshMeetings();
    } catch {
      alert("שגיאה במחיקת הפגישה");
    }
  };

  const handleEdit = (meeting: Meeting) => {
    setEditingMeeting(meeting);
  };


  return (
    <table>
      <thead>
        <tr>
          <th>מספר פגישה</th>
          <th>תאריך פגישה</th>
          <th>פעולות</th>    
        </tr>
      </thead>
      <tbody>
        {meetings.map((meeting) => (
          <tr key={meeting.id}>
            <td>{meeting.meeting_number}</td>
            <td>{meeting.date}</td>
            <td>
              <button onClick={() => handleDelete(meeting.id!)}>מחק</button>
            </td>
            <td>
              <button onClick={() => handleEdit(meeting)}>ערוך</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default PreviousMeetings;
