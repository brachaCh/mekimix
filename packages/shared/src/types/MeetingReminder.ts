export interface MeetingReminder {
  id?: string;
  meeting_id: string;
  user_id: string;
  content: string;
  is_private?: boolean;
  created_at?: string;  
  updated_at?: string;
}
