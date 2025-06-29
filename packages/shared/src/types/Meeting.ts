export interface Meeting {
  id?: string;
  familyId: string;
  mentorId: string;
  meetingNumber: number;
  date: string;
  location: string;
  attendees: string[];
  financialData: string;
  recommendations?: string;
  nextMeetingDate?: string;
  pdfGenerated?: boolean;
  emailSent?: boolean;
  createdAt?: string;
  updatedAt?: string;
}