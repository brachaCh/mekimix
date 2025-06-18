import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface CalendarState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createCalendarSlice = <T>(name: string): Slice<CalendarState<T>> => {
  const initialState: CalendarState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
