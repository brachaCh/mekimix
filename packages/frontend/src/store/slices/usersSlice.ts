import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface UsersState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createUsersSlice = <T>(name: string): Slice<UsersState<T>> => {
  const initialState: UsersState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};
