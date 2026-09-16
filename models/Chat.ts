import mongoose, { Document } from "mongoose";

export interface IChat extends Document {
  admin?: mongoose.Types.ObjectId;
  title: string;
}

const ChatSchema = new mongoose.Schema<IChat>({
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    index: true,
  },
  title: {
    type: String,
    default: 'New AI Chat Session',
  },
}, {
  timestamps: true
});

export default mongoose.models.Chat || mongoose.model<IChat>("Chat", ChatSchema);
