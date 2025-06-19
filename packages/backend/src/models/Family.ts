
import mongoose, { Schema, Document, Types } from 'mongoose';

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
  createdAt: Date;
  updatedAt: Date;
}

const FamilySchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    residenceLocation: { type: String, required: true },
    mentorId: { type: Schema.Types.ObjectId, required: true, ref: 'Mentor' },
    previousMentorIds: [{ type: Schema.Types.ObjectId, ref: 'Mentor' }],
    startDate: { type: Date, required: true },
    initialDebtAmount: { type: Number, required: true },
    monthlyDebtRepayment: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ['active', 'inactive', 'completed'], 
      required: true 
    },
    notes: { type: String },
    budgetSheetUrl: { type: String },
  },
  {
    timestamps: true,  // יוצר אוטומטית createdAt ו-updatedAt
  }
);

const Family = mongoose.model<IFamily>('Family', FamilySchema);

export default Family;
