export interface Meeting {
  id: string;
  family_id: string;
  mentor_id: string;
  meeting_number: number;
  date: string;
  location: string;
  attendees: string[];
  recommendations?: string;
  next_meeting_date?: string;
  pdf_generated?: boolean;
  email_sent?: boolean;
  financial_data_id: string;
  created_at?: string;  
  updated_at?: string;
}


export interface MeetingFormValues {
  family: string;
  date: string;
  location: string;
  attendees: string; 
}
