import mongoose, { Document } from "mongoose";

export interface ILead extends Document {
  business: mongoose.Types.ObjectId;
  status: 'new' | 'qualified' | 'contacted' | 'proposal_sent' | 'negotiation' | 'won' | 'lost' | 'archive';
  opportunityScore: number;
  isBookmarked: boolean;
  tags: string[];
  customFields: { key: string; value: string }[];
  source: 'Manual' | 'AI Generated';
  notes: {
    content: string;
    createdAt: Date;
  }[];
}

const LeadSchema = new mongoose.Schema<ILead>(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
      required: true,
    },
    status: {
      type: String,
      enum: ['new', 'qualified', 'contacted', 'proposal_sent', 'negotiation', 'won', 'lost', 'archive'],
      default: 'new',
      index: true,
    },
    opportunityScore: {
      type: Number,
      default: 0,
      index: true,
    },
    isBookmarked: {
      type: Boolean,
      default: false,
      index: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      }
    ],
    customFields: [
      {
        key: String,
        value: String,
      }
    ],
    source: {
      type: String,
      enum: ['Manual', 'AI Generated'],
      default: 'Manual',
    },
    notes: [
      {
        content: String,
        createdAt: {
          type: Date,
          default: Date.now,
        }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
