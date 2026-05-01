import mongoose, { Schema, Document } from 'mongoose';

export interface ISkillCoin extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  balance: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICoinTransaction extends Document {
  _id: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  amount: number;
  type: 'earn' | 'redeem' | 'transfer';
  activity: string;
  source?: string; // test, game, attendance, referral, etc
  balanceAfter: number;
  createdAt: Date;
  updatedAt: Date;
}

const skillCoinSchema = new Schema<ISkillCoin>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    balance: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

skillCoinSchema.index({ balance: 1 });

const coinTransactionSchema = new Schema<ICoinTransaction>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    type: {
      type: String,
      enum: ['earn', 'redeem', 'transfer'],
      required: true
    },
    activity: { type: String, required: true },
    source: { type: String },
    balanceAfter: { type: Number, required: true },
  },
  { timestamps: true }
);

coinTransactionSchema.index({ studentId: 1 });
coinTransactionSchema.index({ type: 1 });
coinTransactionSchema.index({ createdAt: -1 });

export const SkillCoin = mongoose.model<ISkillCoin>('SkillCoin', skillCoinSchema);
export const CoinTransaction = mongoose.model<ICoinTransaction>('CoinTransaction', coinTransactionSchema);
