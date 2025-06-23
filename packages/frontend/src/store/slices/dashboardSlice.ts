
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Family {
  family: string;
  nameA: string;
  nameB: string;
  residenceLocation: string;
  mentorId: string;
  previousMentorIds: string[];
  startDate: string;
  initialDebtAmount: number;
  monthlyDebtRepayment: number;
  phone: string;
  email: string;
  status: string;
  notes: string;
  budgetSheetUrl: string;
  createdAt: string;
  updatedAt: string;
}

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

export interface Meeting {
  familyId: string;
  mentorId: string;
  meetingNumber: number;
  date: string;
  location: string;
  attendees: string[];
  financialData: FinancialData;
  recommendations: string;
  nextMeetingDate: string;
  pdfGenerated: boolean;
  emailSent: boolean;
}

export interface Task {
  meetingId: string;
  familyId: string;
  description: string;
  status: string;
  comments: string;
  originalMeetingId: string;
  completedAt: string | null;
}

export interface DashboardState {
  families: Family[];
  tasks: Task[];
  meetings: Meeting[];
  loading: boolean;
  error?: string;
}

const initialState: DashboardState = {
  families: [],
  tasks: [],
  meetings: [],
  loading: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setFamilies: (state, action: PayloadAction<Family[]>) => {
      state.families = action.payload;
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },
    setMeetings: (state, action: PayloadAction<Meeting[]>) => {
      state.meetings = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | undefined>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setFamilies,
  setTasks,
  setMeetings,
  setLoading,
  setError,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;