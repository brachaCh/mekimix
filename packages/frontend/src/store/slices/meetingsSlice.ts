import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Meeting } from "../../../../shared/src/types/Meeting"; 

export interface CurrentMeetingState {
  currentMeeting: Meeting | null;
  loading: boolean;
  error: string | null;
}

const initialState: CurrentMeetingState = {
  currentMeeting: null,
  loading: false,
  error: null,
};

const currentMeetingSlice = createSlice({
  name: "currentMeeting",
  initialState,
  reducers: {
    setMeeting: (state, action: PayloadAction<Meeting>) => {
      state.currentMeeting = action.payload;
      state.loading = false;
      state.error = null;
    },
    clearMeeting: (state) => {
      state.currentMeeting = null;
      state.loading = false;
      state.error = null;
    },
    updateField: <K extends keyof Meeting>(
      state: CurrentMeetingState,
      action: PayloadAction<{ field: K; value: Meeting[K] }>
    ) => {
      if (state.currentMeeting) {
        state.currentMeeting[action.payload.field] = action.payload.value;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setMeeting, clearMeeting, updateField, setLoading, setError, clearError } = currentMeetingSlice.actions;


export default currentMeetingSlice.reducer;

export const selectCurrentMeeting = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.currentMeeting;
export const selectMeetingLoading = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.loading;
export const selectMeetingError = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.error; 
