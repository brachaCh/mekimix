import { FinancialData } from './FinancialData';

export interface Meeting {
  id?: string;
  familyId: string;
  mentorId: string;
  meetingNumber: number;
  date: string;
  location: string;
  attendees: string[];
  financialData: FinancialData;
  recommendations?: string;
  nextMeetingDate?: string;
  pdfGenerated?: boolean;
  emailSent?: boolean;
  createdAt?: string;
  updatedAt?: string;
}