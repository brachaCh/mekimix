export enum FamilyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  COMPLETED = 'completed',
}

export interface Family {
  id?: string;
  family?: string;
  nameA: string;
  nameB: string;
  residenceLocation: string;
  mentorId: string;
  previousMentorIds: string[];
  startDate?: string;
  initialDebtAmount?: number;
  monthlyDebtRepayment?: number;
  phone: string;
  email: string;
  status: FamilyStatus;
  notes?: string;
  budgetSheetUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BaseFamily {
  id: string;
  familyName: string;
  status: string;
  lastMeetingDate?: string;
}

