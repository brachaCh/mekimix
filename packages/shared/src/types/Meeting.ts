export interface Meeting {
  id?: string;
  family_id: string;
  mentor_id: string;
  meeting_number: number;
  date: string;
  location: string;
  attendees: string[];
  financial_data_id: string;
  recommendations?: string;
  next_meeting_date?: string;
  pdf_generated?: boolean;
  email_sent?: boolean;
  created_at?: string;
  updated_at?: string;
}
