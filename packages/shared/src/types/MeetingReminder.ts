export interface MeetingReminder {
  id?: string;
  meetingId: string;
  userId: string;
  content: string;
  isPrivate?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
