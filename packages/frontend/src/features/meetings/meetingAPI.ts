import axios from 'axios';

const meetingAPI = {
  deleteMeeting: (id: string) => {
    return axios.delete(`/api/meetings/${id}`);
  },

  updateMeeting: (id: string, updatedData: any) => {
    return axios.put(`/api/meetings/${id}`, updatedData);
  }
};

export default meetingAPI;
