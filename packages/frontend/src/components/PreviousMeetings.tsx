import React from "react";
import meetingAPI from "../features/meetings/meetingAPI";
import { Meeting } from '../../../shared/src/types/Meeting'; 

interface PreviousMeetingsProps {
  meetings: Meeting[];
  refreshMeetings: () => Promise<void>;
  onUpdateMeeting: (id: string, updatedData: Partial<Meeting>) => Promise<void>;
}

const PreviousMeetings: React.FC<PreviousMeetingsProps> = ({ meetings, refreshMeetings }) => {
  const handleDelete = async (id: string) => {
    try {
      await meetingAPI.deleteMeeting(id);
      await refreshMeetings();
    } catch {
      alert("שגיאה במחיקת הפגישה");
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>מספר פגישה</th>
          <th>תאריך פגישה</th>
          <th>מחיקה</th>    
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
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PreviousMeetings;
