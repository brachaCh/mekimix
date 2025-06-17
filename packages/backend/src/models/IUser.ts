import { Schema, model, Document } from 'mongoose';


export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'mentor' | 'admin';
  phone?: string;
  active: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}


const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['mentor', 'admin'],
      required: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);


// יצירת אינדקס ייחודי על האימייל (ליתר ביטחון)
UserSchema.index({ email: 1 }, { unique: true });


export const User = model<IUser>('User', UserSchema);