import axios from 'axios';
import { Meeting } from '../../../../shared/src/types/Meeting';

const meetingAPI = {
  deleteMeeting: (id: string) => {
    return axios.delete(`/api/meetings/${id}`);
  },

  updateMeeting: (id: string, updatedData: any) => {
    return axios.put(`/api/meetings/${id}`, updatedData);
  },

  createMeeting: (meeting_data: any, financial_data: any) => {
    return axios.post(`/api/meetings/dashboard`, {
      meetingData: meeting_data,
      financialData: financial_data,
    });
  }
};

export default meetingAPI;