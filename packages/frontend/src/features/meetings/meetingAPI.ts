import axios from 'axios';
import { Meeting } from '../../../../shared/src/types/Meeting';

const meetingAPI = {
  deleteMeeting: (id: string) => {
    return axios.delete(`/api/meetings/${id}`);
  },

updateMeeting: (id: string, updatedData: Partial<Meeting>) => {
  return axios.patch(`/api/meetings/${id}`, updatedData);
}
};

export default meetingAPI;
