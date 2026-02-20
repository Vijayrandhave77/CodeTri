import mongoose from "mongoose";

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
      type: String, // ✅ store Cloudinary URL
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
  { timestamps: true }
);

const Blog =
  mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;





// import mongoose from "mongoose";

// const blogSchema = new mongoose.Schema(
//   {
//     name: String,
//     slug: {
//       type: String,
//       unique: true,
//     },
//     content: String,
//     type: String,
//     featured_image: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "File",
//     },
//     deletedAt: {
//       type: Date,
//       default: null,
//     },
//   },
//   { timestamps: true }
// );

// const Blog =
//   mongoose.models.Blog || mongoose.model("Blog", blogSchema);

// export default Blog;
