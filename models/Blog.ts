import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    name: {
      typer: String,
    },
    slug: {
      type: String,
      unique: true,
    },
    content: {
      type: String,
    },
    type: {
      type: String,
    },
    featured_image: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "File",
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
