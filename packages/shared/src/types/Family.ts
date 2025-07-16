export enum FamilyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  COMPLETED = 'completed',
}

export interface Family {
  id?: string;
  family?: string;
  name_a: string;
  name_b: string;
  residence_location: string;
  mentor_id: string;
  previous_mentor_ids: string[];
  start_date?: string;
  initial_debt_amount?: number;
  monthly_debt_repayment?: number;
  phone: string;
  email: string;
  status: FamilyStatus;
  notes?: string;
  budget_sheet_url?: string;
  created_at?: string;  
  updated_at?: string;
}

export interface BaseFamily {
  id: string;
  familyName: string;
  status: string;
  lastMeetingDate?: string;
}

