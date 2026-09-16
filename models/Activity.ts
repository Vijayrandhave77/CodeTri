import mongoose, { Document } from "mongoose";

export interface IActivity extends Document {
  lead: mongoose.Types.ObjectId;
  admin?: mongoose.Types.ObjectId;
  type: 'status_change' | 'note_added' | 'email_sent' | 'whatsapp_sent' | 'proposal_generated' | 'task_added' | 'task_completed' | 'comment_added' | 'lead_assigned';
  description: string;
  metadata?: any;
  createdAt: Date;
}

const ActivitySchema = new mongoose.Schema<IActivity>({
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
    index: true,
  },
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  type: {
    type: String,
    enum: ['status_change', 'note_added', 'email_sent', 'whatsapp_sent', 'proposal_generated', 'task_added', 'task_completed', 'comment_added', 'lead_assigned'],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.models.Activity || mongoose.model<IActivity>("Activity", ActivitySchema);
