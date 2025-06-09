// models/Family.ts

import mongoose, { Schema, Document, Types } from 'mongoose';

// מגדירים את הממשק שמייצג משפחה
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
  createdAt?: Date;
  updatedAt?: Date;
}

// מגדירים את הסכמה של Mongoose
const FamilySchema = new Schema<IFamily>(
  {
    name: { type: String, required: true },
    residenceLocation: { type: String, required: true },
    mentorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    previousMentorIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    startDate: { type: Date },
    initialDebtAmount: { type: Number },
    monthlyDebtRepayment: { type: Number },
    status: {
      type: String,
      enum: ['active', 'inactive', 'completed'],
      default: 'active',
    },
    notes: { type: String },
    budgetSheetUrl: { type: String },
  },
  {
    timestamps: true, // מוסיף שדות createdAt ו-updatedAt אוטומטית
  }
);

// מייצאים את המודל (בודקים אם כבר קיים כדי למנוע בעיית קומפילציה בעת פיתוח)
export default mongoose.models.Family || mongoose.model<IFamily>('Family', FamilySchema);