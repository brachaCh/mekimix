import axios from 'axios';
import { Meeting } from '../../../shared/src/types/Meeting';
import { FinancialData } from '../../../shared/src/types/FinancialData';

// טיפוס מורחב עם נתונים פיננסיים (כמו ב־RTK Query)
export interface MeetingWithFinancialData extends Meeting {
  financialData: FinancialData;
}

const meetingAPI = {
  // שליפת פגישה עם מידע פיננסי
  getMeetingWithFinancial: (id: string) => {
    return axios.get<MeetingWithFinancialData>(`/api/meetings/${id}`);
  },

  // עדכון פגישה (חלקי)
  updateMeeting: (id: string, updatedData: Partial<Meeting>) => {
    return axios.patch(`/api/meetings/${id}`, updatedData);
  },

  // מחיקת פגישה
  deleteMeeting: (id: string) => {
    return axios.delete(`/api/meetings/${id}`);
  },
};

export default meetingAPI;
