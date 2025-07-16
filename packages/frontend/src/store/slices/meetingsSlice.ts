import { createSlice, PayloadAction, createSelector, createAsyncThunk } from "@reduxjs/toolkit";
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

export const saveMeeting = createAsyncThunk(
  'meetings/saveMeeting',
  async (meetingData: {
    date: string;
    familyId: string;
    mentorId: string;
    meetingNumber: number;
    location: string;
    attendees: string[];
    financialData?: Partial<FinancialData>;
  }, { rejectWithValue }) => {
    try {
      console.log("🚀 Sending meeting data to backend:", meetingData);

      const response = await fetch('/api/meetings/dashboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          meetingData: {
            date: meetingData.date,
            family_id: meetingData.familyId,
            mentor_id: meetingData.mentorId,
            meeting_number: meetingData.meetingNumber,
            location: meetingData.location,
            attendees: meetingData.attendees,
          },
          financialData: meetingData.financialData,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("❌ Backend error:", result);
        throw new Error(`${result.error || `HTTP ${response.status}`}`);
      }

      console.log("✅ Meeting saved successfully:", result);
      return result.data;
    } catch (error) {
      console.error("❗ Save meeting error:", error);
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

const meetingsSlice = createSlice({
  name: 'meetings',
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
    setNewLocation(state, action: PayloadAction<string>) {
      state.newLocation = action.payload;
    },
    setNewAttendees(state, action: PayloadAction<string[]>) {
      state.newAttendees = action.payload;
    },
    resetForm(state) {
      state.newDate = '';
      state.newFamilyId = '';
      state.newMentorId = '';
      state.newMeetingNumber = 0;
      state.newLocation = '';
      state.newAttendees = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveMeeting.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveMeeting.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMeeting = action.payload;
      })
      .addCase(saveMeeting.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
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
  setNewLocation,
  setNewAttendees,
  resetForm,
} = meetingsSlice.actions;

console.log('🔍 meetingsSlice reducer created');

export default meetingsSlice.reducer;

export const selectCurrentMeeting = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.currentMeeting;

export const selectMeetingLoading = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.loading;

export const selectMeetingError = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.error;

export const selectNewDate = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newDate;

export const selectNewFamilyId = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newFamilyId;

export const selectNewMentorId = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newMentorId;

export const selectNewMeetingNumber = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newMeetingNumber;

export const selectNewLocation = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newLocation;

export const selectNewAttendees = (state: { meetings: CurrentMeetingState }) =>
  state.meetings.newAttendees;
