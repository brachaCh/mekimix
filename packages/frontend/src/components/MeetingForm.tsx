// components/MeetingForm.tsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import {
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
} from '../store/slices/currentMeetingSlice'; // שים לב לנתיב המדויק
import { addMeeting } from '../store/slices/calendarSlice';

export default function MeetingForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { newDate, newFamilyId, newMentorId, newMeetingNumber } = useSelector(
    (state: RootState) => state.currentMeeting
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedMeetingNumber = parseInt(newMeetingNumber || '0') || 0;

    const newMeeting = {
      id: Date.now().toString(),
      date: newDate,
      familyId: newFamilyId,
      mentorId: newMentorId,
      meetingNumber: parsedMeetingNumber,
      location: '',
      attendees: [],
      financialDataId: '',
    };

    dispatch(addMeeting(newMeeting));
    console.log('Data submitted:', newMeeting);
    dispatch(resetForm());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-4 border rounded shadow space-y-4"
    >
      <div>
        <label className="block text-sm font-medium">תאריך</label>
        <input
          type="date"
          value={newDate}
          onChange={(e) => dispatch(setNewDate(e.target.value))}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">מזהה משפחה</label>
        <input
          type="text"
          value={newFamilyId}
          onChange={(e) => dispatch(setNewFamilyId(e.target.value))}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">מזהה מלווה</label>
        <input
          type="text"
          value={newMentorId}
          onChange={(e) => dispatch(setNewMentorId(e.target.value))}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">מספר פגישה</label>
        <input
          type="number"
          value={newMeetingNumber}
          onChange={(e) => dispatch(setNewMeetingNumber(e.target.value))}
          className="w-full border rounded p-2"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
      >
        שמור פגישה
      </button>
    </form>
  );
}
