import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  sector: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  duration: string;
  fee: number;
  mentors: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
  status: 'active' | 'inactive' | 'draft';
  nsqfLevel?: number;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    sector: { type: String, required: true },
    mode: { 
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online'
    },
    duration: { type: String, required: true },
    fee: { type: Number, required: true, default: 0 },
    mentors: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['active', 'inactive', 'draft'],
      default: 'active'
    },
    nsqfLevel: { type: Number },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

courseSchema.index({ title: 1 });
courseSchema.index({ sector: 1 });

export const Course = mongoose.model<ICourse>('Course', courseSchema);
