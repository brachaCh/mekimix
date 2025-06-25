export interface Family {
  id: string;
  name: string;
  residenceLocation: string;
  mentorId: string;
  previousMentorIds: string[]; 
  startDate: string; 
  initialDebtAmount: number;
  monthlyDebtRepayment: number;
  status: 'active' | 'inactive' | 'completed';
  notes?: string;
  budgetSheetUrl?: string;
  createdAt: string;
  updatedAt: string;
}
