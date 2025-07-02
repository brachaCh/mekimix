import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import {
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
} from '../store/slices/meetingsSlice';
import { Meeting } from '../../../shared/src/types/Meeting';

export default function MeetingForm() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    newDate,
    newFamilyId,
    newMentorId,
    newMeetingNumber,
  } = useSelector((state: RootState) => state.currentMeeting);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dataToSubmit = {
      date: newDate,
      familyId: newFamilyId,
      mentorId: newMentorId,
      meetingNumber: newMeetingNumber,
    };

    console.log('Data submitted:', dataToSubmit);
    dispatch(resetForm());
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded shadow space-y-4">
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
          onChange={(e) => dispatch(setNewMeetingNumber(Number(e.target.value)))}
          className="w-full border rounded p-2"
        />
      </div>

      <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
        שלח
      </button>
    </form>
  );
}
