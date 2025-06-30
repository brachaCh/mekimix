import { createSlice } from "@reduxjs/toolkit";
import type { Meeting } from "../../../../shared/src/types/Meeting"; 
import type { Task } from "../../../../shared/src/types/Task";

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
  reducers: {},
});

export default currentMeetingSlice.reducer;

export const selectCurrentMeeting = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.currentMeeting;
export const selectMeetingLoading = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.loading;
export const selectMeetingError = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.error; 
