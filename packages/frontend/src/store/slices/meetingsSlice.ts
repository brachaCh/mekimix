import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Meeting } from "../../../../shared/src/types/Meeting";
import type { FinancialData } from "../../../../shared/src/types/FinancialData";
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
      state.currentMeeting = action.payload;
      state.loading = false;
      state.error = null;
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
// ייצוא האקשנים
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
// ייצוא הרידוסר
export default meetingsSlice.reducer;
// סלקטורים
export const selectCurrentMeeting = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.currentMeeting;
export const selectMeetingLoading = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.loading;
export const selectMeetingError = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.error;
export const selectNewDate = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newDate;
export const selectNewFamilyId = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newFamilyId;
export const selectNewMentorId = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newMentorId;
export const selectNewMeetingNumber = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newMeetingNumber;
export const selectNewLocation = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newLocation;
export const selectNewAttendees = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.newAttendees;
