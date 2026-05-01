import mongoose, { Schema, Document } from 'mongoose';

export interface ITest extends Document {
  _id: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  title: string;
  subject: string;
  duration: number; // in minutes
  totalMarks: number;
  passingMarks: number;
  questions: Array<{
    id: string;
    text: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>;
  createdBy: mongoose.Types.ObjectId;
  status: 'active' | 'archived' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

const testSchema = new Schema<ITest>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    subject: { type: String, required: true },
    duration: { type: Number, required: true }, // minutes
    totalMarks: { type: Number, required: true, default: 100 },
    passingMarks: { type: Number, required: true, default: 40 },
    questions: [{
      id: String,
      text: String,
      options: [String],
      correctAnswer: Number,
      explanation: String,
    }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['active', 'archived', 'draft'],
      default: 'active'
    },
  },
  { timestamps: true }
);

testSchema.index({ courseId: 1 });
testSchema.index({ subject: 1 });

export const Test = mongoose.model<ITest>('Test', testSchema);
