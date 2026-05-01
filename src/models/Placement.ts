import mongoose, { Schema, Document } from 'mongoose';

export interface IInternship extends Document {
  _id: mongoose.Types.ObjectId;
  companyName: string;
  position: string;
  description: string;
  duration: string;
  stipend: number;
  location: string;
  requirements: string[];
  postedBy: mongoose.Types.ObjectId;
  status: 'active' | 'closed' | 'filled';
  createdAt: Date;
  updatedAt: Date;
}

export interface IInternshipApplication extends Document {
  _id: mongoose.Types.ObjectId;
  internshipId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'completed';
  appliedAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPlacement extends Document {
  _id: mongoose.Types.ObjectId;
  companyName: string;
  position: string;
  description: string;
  salary: number;
  location: string;
  requirements: string[];
  postedBy: mongoose.Types.ObjectId;
  status: 'active' | 'closed' | 'filled';
  createdAt: Date;
  updatedAt: Date;
}

export interface IPlacementApplication extends Document {
  _id: mongoose.Types.ObjectId;
  placementId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  status: 'applied' | 'shortlisted' | 'interviewed' | 'offer_received' | 'rejected';
  offerReceived?: boolean;
  offeredSalary?: number;
  appliedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const internshipSchema = new Schema<IInternship>(
  {
    companyName: { type: String, required: true },
    position: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: String, required: true },
    stipend: { type: Number, required: true },
    location: { type: String, required: true },
    requirements: [{ type: String }],
    postedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['active', 'closed', 'filled'],
      default: 'active'
    },
  },
  { timestamps: true }
);

const internshipApplicationSchema = new Schema<IInternshipApplication>(
  {
    internshipId: { type: Schema.Types.ObjectId, ref: 'Internship', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['applied', 'shortlisted', 'selected', 'rejected', 'completed'],
      default: 'applied'
    },
    appliedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

const placementSchema = new Schema<IPlacement>(
  {
    companyName: { type: String, required: true },
    position: { type: String, required: true },
    description: { type: String, required: true },
    salary: { type: Number, required: true },
    location: { type: String, required: true },
    requirements: [{ type: String }],
    postedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['active', 'closed', 'filled'],
      default: 'active'
    },
  },
  { timestamps: true }
);

const placementApplicationSchema = new Schema<IPlacementApplication>(
  {
    placementId: { type: Schema.Types.ObjectId, ref: 'Placement', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['applied', 'shortlisted', 'interviewed', 'offer_received', 'rejected'],
      default: 'applied'
    },
    offerReceived: { type: Boolean, default: false },
    offeredSalary: { type: Number },
    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

internshipSchema.index({ status: 1 });
internshipApplicationSchema.index({ studentId: 1, internshipId: 1 }, { unique: true });

placementSchema.index({ status: 1 });
placementApplicationSchema.index({ studentId: 1, placementId: 1 }, { unique: true });

export const Internship = mongoose.model<IInternship>('Internship', internshipSchema);
export const InternshipApplication = mongoose.model<IInternshipApplication>(
  'InternshipApplication',
  internshipApplicationSchema
);
export const Placement = mongoose.model<IPlacement>('Placement', placementSchema);
export const PlacementApplication = mongoose.model<IPlacementApplication>(
  'PlacementApplication',
  placementApplicationSchema
);
