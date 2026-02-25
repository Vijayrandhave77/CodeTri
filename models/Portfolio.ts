import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const portfolioSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      required: true,
    },

    shortDescription: {
      type: String,
      required: true,
    },

    image: {
      type: String, // image URL (Cloudinary / local)
      required: true,
    },

    projectUrl: {
      type: String,
      required: true,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

portfolioSchema.plugin(mongoosePaginate);
const Portfolio =
  mongoose.models.Portfolio || mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;
