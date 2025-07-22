import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import {
  saveMeeting,
  selectMeetingLoading,
  selectMeetingError,
  selectNewDate,
  selectNewFamilyId,
  selectNewMentorId,
  selectNewMeetingNumber,
  selectNewLocation,
  selectNewAttendees,
  selectCurrentMeeting,
  resetForm,
} from '../../store/slices/meetingsSlice';

const useMeetingForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  const saving = useSelector(selectMeetingLoading);
  const error = useSelector(selectMeetingError);
  const newDate = useSelector(selectNewDate);
  const newFamilyId = useSelector(selectNewFamilyId);
  const newMentorId = useSelector(selectNewMentorId);
  const newMeetingNumber = useSelector(selectNewMeetingNumber);
  const newLocation = useSelector(selectNewLocation);
  const newAttendees = useSelector(selectNewAttendees);
  const currentMeeting = useSelector(selectCurrentMeeting);

  const handleSaveMeeting = useCallback(async () => {
    if (!newDate || !newFamilyId || !newMentorId || newMeetingNumber <= 0) {
      throw new Error('נא למלא את כל השדות הנדרשים');
    }

    const financialData = currentMeeting?.financialData || undefined;

    const meetingData = {
      date: newDate,
      familyId: newFamilyId,
      mentorId: newMentorId,
      meetingNumber: newMeetingNumber,
      location: newLocation,
      attendees: newAttendees,
      financialData,
    };

    try {
      const result = await dispatch(saveMeeting(meetingData)).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  }, [
    dispatch,
    newDate,
    newFamilyId,
    newMentorId,
    newMeetingNumber,
    newLocation,
    newAttendees,
    currentMeeting?.financialData,
  ]);

  const handleResetForm = useCallback(() => {
    dispatch(resetForm());
  }, [dispatch]);

  const isFormValid = useCallback(() => {
    return !!(newDate && newFamilyId && newMentorId && newMeetingNumber > 0);
  }, [newDate, newFamilyId, newMentorId, newMeetingNumber]);

  return {
    saving,
    error,
    
    formData: {
      newDate,
      newFamilyId,
      newMentorId,
      newMeetingNumber,
      newLocation,
      newAttendees,
    },
    
    handleSaveMeeting,
    handleResetForm,
    isFormValid,
    
    currentMeeting,
  };
};

export default useMeetingForm;