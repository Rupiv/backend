import mongoose, { Schema, Document } from 'mongoose';

export interface IReward extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  costInCoins: number;
  type: 'discount' | 'pass' | 'merchandise' | 'service';
  value?: number; // for discounts
  quantity?: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface IRewardRedemption extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  rewardId: mongoose.Types.ObjectId;
  coinsSpent: number;
  redeemedAt: Date;
  claimedAt?: Date;
  status: 'pending' | 'claimed' | 'expired';
  createdAt: Date;
  updatedAt: Date;
}

export interface IAttendance extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  date: Date;
  status: 'present' | 'absent' | 'late';
  createdAt: Date;
  updatedAt: Date;
}

export interface ICertificate extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  testId?: mongoose.Types.ObjectId;
  certificateId: string;
  issuedAt: Date;
  expiresAt?: Date;
  verificationCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const rewardSchema = new Schema<IReward>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    costInCoins: { type: Number, required: true },
    type: {
      type: String,
      enum: ['discount', 'pass', 'merchandise', 'service'],
      required: true
    },
    value: { type: Number },
    quantity: { type: Number },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    },
  },
  { timestamps: true }
);

const rewardRedemptionSchema = new Schema<IRewardRedemption>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    rewardId: { type: Schema.Types.ObjectId, ref: 'Reward', required: true },
    coinsSpent: { type: Number, required: true },
    redeemedAt: { type: Date, default: Date.now },
    claimedAt: { type: Date },
    status: {
      type: String,
      enum: ['pending', 'claimed', 'expired'],
      default: 'pending'
    },
  },
  { timestamps: true }
);

const attendanceSchema = new Schema<IAttendance>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      default: 'absent'
    },
  },
  { timestamps: true }
);

const certificateSchema = new Schema<ICertificate>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    testId: { type: Schema.Types.ObjectId, ref: 'Test' },
    certificateId: { type: String, unique: true, required: true },
    issuedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    verificationCode: { type: String, unique: true, required: true },
  },
  { timestamps: true }
);

rewardSchema.index({ type: 1 });
rewardRedemptionSchema.index({ studentId: 1 });
rewardRedemptionSchema.index({ status: 1 });
attendanceSchema.index({ studentId: 1, courseId: 1, date: 1 }, { unique: true });
certificateSchema.index({ studentId: 1 });
certificateSchema.index({ verificationCode: 1 });

export const Reward = mongoose.model<IReward>('Reward', rewardSchema);
export const RewardRedemption = mongoose.model<IRewardRedemption>(
  'RewardRedemption',
  rewardRedemptionSchema
);
export const Attendance = mongoose.model<IAttendance>('Attendance', attendanceSchema);
export const Certificate = mongoose.model<ICertificate>('Certificate', certificateSchema);
