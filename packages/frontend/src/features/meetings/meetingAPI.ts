export {
  useDeleteMeetingMutation,
  useUpdateMeetingMutation,
  useCreateMeetingMutation
} from '../../api/MeetingsApi';

const meetingAPI = {
  deleteMeeting: () => {
    console.warn('This method is deprecated. Use useDeleteMeetingMutation hook instead.');
  },
  updateMeeting: () => {
    console.warn('This method is deprecated. Use useUpdateMeetingMutation hook instead.');
  },
  createMeeting: () => {
    console.warn('This method is deprecated. Use useCreateMeetingMutation hook instead.');
  }
};

export default meetingAPI;