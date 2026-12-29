import mongoose, { Document, Model, Schema } from "mongoose";

export interface IBlogReminderHistory {
  sentAt: Date;
  status: "success" | "failed";
  recipients: string[];
  error?: string;
  messageId?: string;
}

export interface IBlogReminder extends Document {
  title: string;
  startDate: Date;
  endDate: Date;
  reminderTime: string; // "HH:mm" in 24h format, e.g. "09:30"
  frequency: "daily" | "weekdays" | "weekly" | "custom_days";
  selectedDays: number[]; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  recipients: string[];
  subject: string;
  notes?: string;
  isActive: boolean;
  lastSentAt?: Date;
  history: IBlogReminderHistory[];
  createdAt: Date;
  updatedAt: Date;
}

const BlogReminderHistorySchema = new Schema<IBlogReminderHistory>(
  {
    sentAt: { type: Date, default: Date.now },
    status: { type: String, enum: ["success", "failed"], required: true },
    recipients: [{ type: String, trim: true }],
    error: { type: String },
    messageId: { type: String },
  },
  { _id: true }
);

const BlogReminderSchema = new Schema<IBlogReminder>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    reminderTime: {
      type: String,
      required: [true, "Reminder time is required"],
      trim: true,
      default: "09:00",
    },
    frequency: {
      type: String,
      enum: ["daily", "weekdays", "weekly", "custom_days"],
      default: "daily",
    },
    selectedDays: {
      type: [Number],
      default: [1], // Default to Monday if weekly
    },
    recipients: {
      type: [String],
      default: [],
    },
    subject: {
      type: String,
      default: "Reminder: Time to publish a new blog post! ✍️",
      trim: true,
    },
    notes: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastSentAt: {
      type: Date,
      default: null,
    },
    history: {
      type: [BlogReminderHistorySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Helpful index for scheduler queries
BlogReminderSchema.index({ isActive: 1, startDate: 1, endDate: 1 });

const BlogReminder: Model<IBlogReminder> =
  mongoose.models.BlogReminder ||
  mongoose.model<IBlogReminder>("BlogReminder", BlogReminderSchema);

export default BlogReminder;
