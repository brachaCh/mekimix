
export interface IFamily extends Document {
  name: string;
  residenceLocation: string;
  mentorId: Types.ObjectId;
  previousMentorIds: Types.ObjectId[];
  startDate: Date;
  initialDebtAmount: number;
  monthlyDebtRepayment: number;
  status: 'active' | 'inactive' | 'completed';
  notes?: string;
  budgetSheetUrl?: string;
    },
    notes: { type: String },
    budgetSheetUrl: { type: String },
  },
  {