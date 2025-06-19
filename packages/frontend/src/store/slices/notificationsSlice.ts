import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface NotificationsState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createNotificationsSlice = <T>(name: string): Slice<NotificationsState<T>> => {
  const initialState: NotificationsState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
