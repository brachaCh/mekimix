// slices/currentMeetingSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CurrentMeetingState {
  newDate: string;
  newFamilyId: string;
  newMentorId: string;
  newMeetingNumber: string; // נשמור כמחרוזת כדי להקל על קליטת ערכים מהאינפוט
}

const initialState: CurrentMeetingState = {
  newDate: '',
  newFamilyId: '',
  newMentorId: '',
  newMeetingNumber: '',
};

const currentMeetingSlice = createSlice({
  name: 'currentMeeting',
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
    setNewMeetingNumber: (state, action: PayloadAction<string>) => {
      state.newMeetingNumber = action.payload;
    },
    resetForm: (state) => {
      state.newDate = '';
      state.newFamilyId = '';
      state.newMentorId = '';
      state.newMeetingNumber = '';
    },
  },
});

export const {
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
} = currentMeetingSlice.actions;

export default currentMeetingSlice.reducer;
