
import { createSlice } from '@reduxjs/toolkit';

const familiesSlice = createSlice({
  name: 'families',
  initialState: {
    familyList: [],
    currentFamily: null, 
  },
  reducers: {
    setFamilies(state, action) {
      state.familyList = action.payload;
    },
    setCurrentFamily(state, action) {
      state.currentFamily = action.payload;
    },
  },
});

export const { setFamilies, setCurrentFamily } = familiesSlice.actions;
export default familiesSlice.reducer;
