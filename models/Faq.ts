import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";
const faqSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      default: "faq",
    },
    values: [
      {
        ques: String,
        ans: String,
        _id: false,
      },
    ],
    meta_title: {
      type: String,
    },
    meta_description: {
      type: String,
    },
    meta_keywords: {
      type: String,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

faqSchema.plugin(mongoosePaginate);
const Faq = mongoose.models.Faq || mongoose.model("Faq", faqSchema);
export default Faq;
