import mongoose, { Document } from "mongoose";

export interface IEmail extends Document {
  lead: mongoose.Types.ObjectId;
  sender?: mongoose.Types.ObjectId;
  recipientEmail: string;
  subject: string;
  body: string;
  html?: string;
  type: 'cold_email' | 'follow_up' | 'proposal_email' | 'reminder' | 'thank_you';
  status: 'draft' | 'sending' | 'sent' | 'failed' | 'opened' | 'replied';
  sentAt?: Date;
  openedAt?: Date;
  repliedAt?: Date;
}

const EmailSchema = new mongoose.Schema<IEmail>({
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  recipientEmail: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  html: {
    type: String,
  },
  type: {
    type: String,
    enum: ['cold_email', 'follow_up', 'proposal_email', 'reminder', 'thank_you'],
    default: 'cold_email',
  },
  status: {
    type: String,
    enum: ['draft', 'sending', 'sent', 'failed', 'opened', 'replied'],
    default: 'draft',
  },
  sentAt: Date,
  openedAt: Date,
  repliedAt: Date,
}, {
  timestamps: true
});

export default mongoose.models.Email || mongoose.model<IEmail>("Email", EmailSchema);
