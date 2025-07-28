import { BaseEntity } from "./BaseEntity";

export interface Meeting extends BaseEntity{
  family_id: string;
  mentor_id:string;
  meeting_number: number;
  date: string;
  location: string;
  attendees: string[];
  next_meeting_date?: string;
  pdf_generated?: boolean;
  email_sent?: boolean;
  financial_data_id?:string;
}



