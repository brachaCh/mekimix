import { createSlice, PayloadAction, Slice } from "@reduxjs/toolkit";

 export interface FamiliesState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

export const createFamiliesSlice = <T>(name: string): Slice<FamiliesState<T>> => {
  const initialState: FamiliesState<T> = {
    items: [],
    loading: false,
  };

  return createSlice({
    name,
    initialState,
    reducers: {},
  });
};