import mongoose, { Schema, Document } from 'mongoose';

export interface ITestResult extends Document {
  _id: mongoose.Types.ObjectId;
  testId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  score: number;
  maxScore: number;
  correctAnswers: number;
  totalQuestions: number;
  rank?: number;
  passed: boolean;
  completedAt: Date;
  duration: number; // time taken in seconds
  coinsEarned: number;
  certificateIssued: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const testResultSchema = new Schema<ITestResult>(
  {
    testId: { type: Schema.Types.ObjectId, ref: 'Test', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    correctAnswers: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    rank: { type: Number },
    passed: { type: Boolean, required: true },
    completedAt: { type: Date, default: Date.now },
    duration: { type: Number, required: true },
    coinsEarned: { type: Number, default: 0 },
    certificateIssued: { type: Boolean, default: false },
  },
  { timestamps: true }
);

testResultSchema.index({ testId: 1, studentId: 1 }, { unique: true });
testResultSchema.index({ passed: 1 });
testResultSchema.index({ studentId: 1 });

export const TestResult = mongoose.model<ITestResult>('TestResult', testResultSchema);
