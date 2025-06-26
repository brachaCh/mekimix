import { baseApi } from '../../app/baseApi';  // נתיב נכון לקובץ baseApi
import { z } from 'zod';  // אם אתה משתמש ב-Zod לוולידציה, אתה יכול להגדיר סוגים כאן

// הגדרת ה-endpoint
export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateUser: builder.mutation<void, { name: string; email: string; phone: string }>({
      query: (user) => ({
        url: '/update-user',  // הנתיב שלך ב-API
        method: 'POST',  // אם זה עדכון, בדרך כלל נשתמש ב-POST
        body: user,  // הגוף הוא הנתונים מהטופס
      }),
    }),
  }),
});

export const { useUpdateUserMutation } = usersApi;  // סינגל למוטציה הזו בקומפוננטות שלך
