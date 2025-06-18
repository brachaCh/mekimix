import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface DashboardState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createDashboardSlice = <T>(name: string): Slice<DashboardState<T>> => {
  const initialState: DashboardState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
