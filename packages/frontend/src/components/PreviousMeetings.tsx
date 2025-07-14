import React, { useState } from "react";
import meetingAPI from "../features/meetings/meetingAPI";
import { Meeting } from '../../../shared/src/types/Meeting'; 

interface PreviousMeetingsProps {
  meetings: Meeting[];
  refreshMeetings: () => Promise<void>;
  onUpdateMeeting: (id: string, updatedData: Partial<Meeting>) => Promise<void>;
}

const PreviousMeetings: React.FC<PreviousMeetingsProps> = ({ meetings, refreshMeetings, onUpdateMeeting }) => {
  const [editingMeetingId, setEditingMeetingId] = useState<string | null>(null);
  const [editedMeetingData, setEditedMeetingData] = useState<Partial<Meeting>>({});

  const handleEdit = (meeting: Meeting) => {
    setEditingMeetingId(meeting.id!);
    setEditedMeetingData({
      meeting_number: meeting.meeting_number,
      date: meeting.date,
    });
  };

  const handleCancel = () => {
    setEditingMeetingId(null);
    setEditedMeetingData({});
  };

  const handleChange = (field: keyof Meeting, value: string | number) => {
    setEditedMeetingData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!editingMeetingId) return;
    try {
      await onUpdateMeeting(editingMeetingId, editedMeetingData);
      setEditingMeetingId(null);
      setEditedMeetingData({});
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
            <td>
              {editingMeetingId === meeting.id ? (
                <input
                  type="number"
                  value={editedMeetingData.meeting_number ?? ""}
                  onChange={(e) => handleChange("meeting_number", Number(e.target.value))}
                />
              ) : (
                meeting.meeting_number
              )}
            </td>
            <td>
              {editingMeetingId === meeting.id ? (
                <input
                  type="date"
                  value={editedMeetingData.date ?? ""}
                  onChange={(e) => handleChange("date", e.target.value)}
                />
              ) : (
                meeting.date
              )}
            </td>
            <td>
              {editingMeetingId === meeting.id ? (
                <>
                  <button onClick={handleSave}>שמור</button>
                  <button onClick={handleCancel}>בטל</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEdit(meeting)}>ערוך</button>
                  <button onClick={() => handleDelete(meeting.id!)}>מחק</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PreviousMeetings;
