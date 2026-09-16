import mongoose, { Document } from "mongoose";

export interface ITask extends Document {
  title: string;
  description?: string;
  lead: mongoose.Types.ObjectId;
  assignedTo?: mongoose.Types.ObjectId;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'completed';
}

const TaskSchema = new mongoose.Schema<ITask>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
    index: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  dueDate: Date,
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
    index: true,
  },
}, {
  timestamps: true
});

export default mongoose.models.Task || mongoose.model<ITask>("Task", TaskSchema);
