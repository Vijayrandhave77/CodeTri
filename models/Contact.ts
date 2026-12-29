import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    phone: {
      type: String,
    },

    subject: {
      type: String,
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["new", "read", "replied"],
      default: "new",
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

contactSchema.plugin(mongoosePaginate);
const Contact =
  mongoose.models.Contact || mongoose.model("Contact", contactSchema);

export default Contact;
