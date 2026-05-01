import mongoose, { Schema, Document } from 'mongoose';

export interface IForumThread extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  content: string;
  category: string;
  createdBy: mongoose.Types.ObjectId;
  replies: Array<{
    _id: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    content: string;
    createdAt: Date;
    updatedAt: Date;
  }>;
  status: 'active' | 'resolved' | 'closed';
  replyCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDoubt extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  assignmentId?: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  topic: string;
  question: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: mongoose.Types.ObjectId; // mentor
  reply?: string;
  status: 'open' | 'in_progress' | 'resolved' | 'pending';
  createdAt: Date;
  updatedAt: Date;
}

const forumThreadSchema = new Schema<IForumThread>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    replies: [{
      _id: { type: Schema.Types.ObjectId, default: () => new mongoose.Types.ObjectId() },
      userId: { type: Schema.Types.ObjectId, ref: 'User' },
      content: String,
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now },
    }],
    status: {
      type: String,
      enum: ['active', 'resolved', 'closed'],
      default: 'active'
    },
    replyCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const doubtSchema = new Schema<IDoubt>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    assignmentId: { type: Schema.Types.ObjectId, ref: 'Assignment' },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    topic: { type: String, required: true },
    question: { type: String, required: true },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium'
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
    reply: { type: String },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'pending'],
      default: 'open'
    },
  },
  { timestamps: true }
);

forumThreadSchema.index({ category: 1 });
forumThreadSchema.index({ createdBy: 1 });
forumThreadSchema.index({ status: 1 });

doubtSchema.index({ studentId: 1 });
doubtSchema.index({ courseId: 1 });
doubtSchema.index({ status: 1 });
doubtSchema.index({ priority: 1 });

export const ForumThread = mongoose.model<IForumThread>('ForumThread', forumThreadSchema);
export const Doubt = mongoose.model<IDoubt>('Doubt', doubtSchema);
