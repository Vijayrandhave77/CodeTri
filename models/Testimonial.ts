import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const testimonialSchema = new mongoose.Schema(
  {
    name: {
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
    description: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
    },
    type: {
      type: String,
      default: "testimonial",
    },
    featured_image: {
      type: String,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

testimonialSchema.plugin(mongoosePaginate);
const Testimonial = mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);

export default Testimonial;
