import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface RemindersState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createRemindersSlice = <T>(name: string): Slice<RemindersState<T>> => {
  const initialState: RemindersState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
