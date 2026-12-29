import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    content: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      default: "blog",
    },

    featured_image: {
      type: String,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
    },

    deletedAt: {
      type: Date,
      default: null,
    },
    meta_title: String,
    meta_description: String,
    tags: [String],
    category: String,
  },
  { timestamps: true },
);

blogSchema.plugin(mongoosePaginate);
const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;
