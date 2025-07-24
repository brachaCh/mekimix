import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface Task {
  id: string;
  description: string;
  status: string;
}

interface TaskHistoryState {
  tasks: Task[];
  loading: boolean;
  error?: string;
}

const initialState: TaskHistoryState = {
  tasks: [],
  loading: false,
};

export const fetchCompletedTasksByFamily = createAsyncThunk(
  'taskHistory/fetchCompletedTasksByFamily',
  async (familyId: string, thunkAPI) => {
    try {
      const response = await axios.get(`/api/families/${familyId}/completed-tasks`);
      return response.data.data; 
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message || 'Failed to fetch tasks');
    }
  }
);

const taskHistorySlice = createSlice({
  name: 'taskHistory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompletedTasksByFamily.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchCompletedTasksByFamily.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchCompletedTasksByFamily.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default taskHistorySlice.reducer;
