import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    name: String,
    slug: {
      type: String,
      unique: true,
    },
    content: String,
    type: String,
    featured_image: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "File",
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const Blog =
  mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;
