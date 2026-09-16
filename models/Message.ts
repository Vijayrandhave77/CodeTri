import mongoose, { Document } from "mongoose";

export interface IMessage extends Document {
  chat: mongoose.Types.ObjectId;
  role: 'user' | 'assistant';
  content: string;
  suggestedLeads?: mongoose.Types.ObjectId[];
  createdAt: Date;
}

const MessageSchema = new mongoose.Schema<IMessage>({
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
    index: true,
  },
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  suggestedLeads: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema);
