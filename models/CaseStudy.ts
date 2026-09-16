import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const caseStudySchema = new mongoose.Schema(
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
    industry: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    featured_image: {
      type: String,
      required: true,
    },
    projectOverview: {
      type: String,
    },
    challenge: {
      type: String,
    },
    solution: {
      type: String,
    },
    results: {
      type: [{ stat: String, label: String }],
      default: [],
    },
    technologyStack: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

caseStudySchema.plugin(mongoosePaginate);

const CaseStudy = mongoose.models.CaseStudy || mongoose.model("CaseStudy", caseStudySchema);

export default CaseStudy;
