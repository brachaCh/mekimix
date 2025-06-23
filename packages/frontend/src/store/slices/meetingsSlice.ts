import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface Meeting {
  _id: string;
  familyId: string;
  mentorId: string;
  meetingNumber: number;
  date: string;
}

export interface MeetingsState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;

  newDate: string;
  newFamilyId: string;
  newMentorId: string;
  newMeetingNumber: number;
}

export const createMeetingsSlice = <T>(name: string): Slice<MeetingsState<T>> => {
  const initialState: MeetingsState<T> = {
    items: [],
    loading: false,
    newDate: '',
    newFamilyId: '',
    newMentorId: '',
    newMeetingNumber: 0,
  };

  return createSlice({
    name,
    initialState,
    reducers: {
      setNewDate(state, action: PayloadAction<string>) {
        state.newDate = action.payload;
      },
      setNewFamilyId(state, action: PayloadAction<string>) {
        state.newFamilyId = action.payload;
      },
      setNewMentorId(state, action: PayloadAction<string>) {
        state.newMentorId = action.payload;
      },
      setNewMeetingNumber(state, action: PayloadAction<number>) {
        state.newMeetingNumber = action.payload;
      },
      resetForm(state) {
        state.newDate = '';
        state.newFamilyId = '';
        state.newMentorId = '';
        state.newMeetingNumber = 0;
      },
    },
  });
};

// יצירת הסלייס בפועל
export const meetingsSlice = createMeetingsSlice<Meeting>('meetings');

export const {
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
} = meetingsSlice.actions;

export default meetingsSlice.reducer;
