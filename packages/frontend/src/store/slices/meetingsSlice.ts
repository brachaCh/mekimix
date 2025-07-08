import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Meeting } from "../../../../shared/src/types/Meeting";
import type { FinancialData } from "../../../../shared/src/types/FinancialData";
import type { RootState } from "../../store"; // ← שורת ייבוא חשובה

export interface CurrentMeetingState {
  currentMeeting: (Meeting & { financialData: FinancialData | null }) | null;
  loading: boolean;
  error: string | null;
  newDate: string;
  newFamilyId: string;
  newMentorId: string;
  newMeetingNumber: number;
  newLocation: string;
  newAttendees: string[];
}

const initialState: CurrentMeetingState = {
  currentMeeting: null,
  loading: false,
  error: null,
  newDate: '',
  newFamilyId: '',
  newMentorId: '',
  newMeetingNumber: 0,
  newLocation: '',
  newAttendees: [],
};

const meetingsSlice = createSlice({
  name: 'currentMeeting',
  initialState,
  reducers: {
    setLoading(state) {
      state.loading = true;
      state.error = null;
    },
   setMeeting(state, action: PayloadAction<Meeting & { financialData: FinancialData | null }>) {
  const meeting = action.payload;
  state.currentMeeting = meeting;
  state.loading = false;
  state.error = null;

  state.newDate = meeting.date?.split("T")[0] || '';
  state.newMeetingNumber = meeting.meeting_number;
  state.newLocation = meeting.location || '';
  state.newAttendees = meeting.attendees || [];
  state.newFamilyId = meeting.family_id || '';
  state.newMentorId = meeting.mentor_id || '';
},

    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
    updateFinancialData(state, action: PayloadAction<Partial<FinancialData>>) {
      if (state.currentMeeting && state.currentMeeting.financialData) {
        state.currentMeeting.financialData = {
          ...state.currentMeeting.financialData,
          ...action.payload,
        };
      }
    },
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
    setNewLocation(state, action: PayloadAction<string>) {
      state.newLocation = action.payload;
    },
    setNewAttendees(state, action: PayloadAction<string[]>) {
      state.newAttendees = action.payload;
    },
  },
});

export const {
  setLoading,
  setMeeting,
  setError,
  updateFinancialData,
  setNewDate,
  setNewFamilyId,
  setNewMentorId,
  setNewMeetingNumber,
  resetForm,
  setNewLocation,
  setNewAttendees,
} = meetingsSlice.actions;

export default meetingsSlice.reducer;

export const selectCurrentMeeting = (state: RootState) =>
  state.currentMeeting?.currentMeeting ?? null;

export const selectMeetingLoading = (state: RootState) =>
  state.currentMeeting?.loading ?? false;

export const selectMeetingError = (state: RootState) =>
  state.currentMeeting?.error ?? null;

export const selectNewDate = (state: RootState) =>
  state.currentMeeting.newDate;

export const selectNewFamilyId = (state: RootState) =>
  state.currentMeeting.newFamilyId;

export const selectNewMentorId = (state: RootState) =>
  state.currentMeeting.newMentorId;

export const selectNewMeetingNumber = (state: RootState) =>
  state.currentMeeting.newMeetingNumber;

export const selectNewLocation = (state: RootState) =>
  state.currentMeeting.newLocation;

export const selectNewAttendees = (state: RootState) =>
  state.currentMeeting.newAttendees;
