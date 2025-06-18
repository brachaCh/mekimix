import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface MeetingsState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createMeetingsSlice = <T>(name: string): Slice<MeetingsState<T>> => {
  const initialState: MeetingsState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
