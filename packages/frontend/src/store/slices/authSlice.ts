import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

export interface AuthState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createAuthSlice = <T>(name: string): Slice<AuthState<T>> => {
  const initialState: AuthState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {
      // כאן תוכל להוסיף רדוסר לפי הצורך
    },
  });
};
