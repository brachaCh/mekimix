import { createSlice, PayloadAction, Slice } from '@reduxjs/toolkit';

// טיפוס של משפחה
export type Family = {
  id: number;
  name: string;
  status: 'ok' | 'alert';
};

// טיפוס של סטייט כללי עבור משפחות
export interface FamiliesState<T> {
  items: T[];
  selectedItem?: T;
  loading: boolean;
  error?: string;
}

// יצירת מצב התחלתי עם נתונים מדומים (mock data)
const initialState: FamiliesState<Family> = {
  items: [
    { id: 1, name: 'משפחת כהן', status: 'ok' },
    { id: 2, name: 'משפחת לוי', status: 'alert' },
  ],
  loading: false,
};

// יצירת הסלייס בפועל
const familiesSlice: Slice<FamiliesState<Family>> = createSlice({
  name: 'families',
  initialState,
  reducers: {
    // ניתן להוסיף כאן פעולות (actions) בעתיד
  },
});

export default familiesSlice.reducer;