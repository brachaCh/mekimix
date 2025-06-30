import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Meeting } from "../../../../shared/src/types/Meeting"; 
import type { Task } from "../../../../shared/src/types/Task";

interface MeetingsState {
  newDate: string;
  newFamilyId: string;
  newMentorId: string;
  newMeetingNumber: number;
}

const initialState: MeetingsState = {
  newDate: '',
  newFamilyId: '',
  newMentorId: '',
  newMeetingNumber: 0,
};

const meetingsSlice = createSlice({
  name: 'meetings',
  initialState,
  reducers: {
    setNewDate: (state, action: PayloadAction<string>) => {
      state.newDate = action.payload;
    },
    setNewFamilyId: (state, action: PayloadAction<string>) => {
      state.newFamilyId = action.payload;
    },
    setNewMentorId: (state, action: PayloadAction<string>) => {
      state.newMentorId = action.payload;
    },
    setNewMeetingNumber: (state, action: PayloadAction<number>) => {
      state.newMeetingNumber = action.payload;
    },
    resetForm: () => initialState,
  },
});

export const {
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
} = meetingsSlice.actions;

export default meetingsSlice.reducer;
