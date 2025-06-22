import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Type for the meeting's financial data
export interface FinancialData {
  totalIncome: number;
  totalExpenses: number;
  currentDebtAmount: number;
  incomeExpenseDifference: number;
  oneTimeDebtRepayment: number;
  monthlyDebtRepayment: number;
  differenceAfterRepayment: number;
  shortTermSavings: number;
  longTermSavings: number;
}

// Type for the session object
export interface Meeting {
  _id?: string;
  familyId: string;
  mentorId: string;
  meetingNumber: number;
  date: string;
  location: string;
  attendees: string[];
  financialData: FinancialData;
  recommendations?: string;
  nextMeetingDate?: string;
  pdfGenerated?: boolean;
  emailSent?: boolean;
}

// Climb to the slice's state
export interface CurrentMeetingState {
  currentMeeting: Meeting | null;
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: CurrentMeetingState = {
  currentMeeting: null,
  loading: false,
  error: null,
};

// Create the slice
const currentMeetingSlice = createSlice({
  name: "currentMeeting",
  initialState,
  reducers: {
    // Action to save the entire meeting
    setMeeting: (state, action: PayloadAction<Meeting>) => {
      state.currentMeeting = action.payload;
      state.loading = false;
      state.error = null;
    },
    // Action to reset the meeting
    clearMeeting: (state) => {
      state.currentMeeting = null;
      state.loading = false;
      state.error = null;
    },
    // Action to update a single field from the session
    updateField: <K extends keyof Meeting>(
      state: CurrentMeetingState,
      action: PayloadAction<{ field: K; value: Meeting[K] }>
    ) => {
      if (state.currentMeeting) {
        state.currentMeeting[action.payload.field] = action.payload.value;
      }
    },
    // Loading status mark
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Display an error message
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    // Reset error message
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Export the actions
export const { setMeeting, clearMeeting, updateField, setLoading, setError, clearError } = currentMeetingSlice.actions;

// Export the reducer
export default currentMeetingSlice.reducer;

export const selectCurrentMeeting = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.currentMeeting;
export const selectMeetingLoading = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.loading;
export const selectMeetingError = (state: { currentMeeting: CurrentMeetingState }) =>
  state.currentMeeting.error; 
