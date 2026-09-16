import mongoose from "mongoose";
import "dotenv/config";

const caseStudySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, required: true },
    industry: { type: String, required: true },
    shortDescription: { type: String, required: true },
    featured_image: { type: String, required: true },
    projectOverview: { type: String },
    challenge: { type: String },
    solution: { type: String },
    results: { type: [{ stat: String, label: String }], default: [] },
    technologyStack: { type: [String], default: [] },
    liveUrl: { type: String },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const CaseStudy = mongoose.models.CaseStudy || mongoose.model("CaseStudy", caseStudySchema);

async function fixSlugs() {
  try {
    const dbUri = `mongodb://${process.env.DB_USERNAME}:${process.env.DB_PASS}@ac-dwrpxci-shard-00-00.o4cvr9a.mongodb.net:27017,ac-dwrpxci-shard-00-01.o4cvr9a.mongodb.net:27017,ac-dwrpxci-shard-00-02.o4cvr9a.mongodb.net:27017/${process.env.DB_NAME}?ssl=true&replicaSet=atlas-jhv7w4-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Kodetritechnologies`;
    
    console.log("Connecting to MongoDB...");
    await mongoose.connect(dbUri);
    console.log("Connected successfully.");

    const caseStudies = await CaseStudy.find({});
    console.log(`Found ${caseStudies.length} case studies to process.`);

    for (const cs of caseStudies) {
      let baseSlug = cs.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

      let newSlug = baseSlug;
      let slugExists = await CaseStudy.findOne({ slug: newSlug, _id: { $ne: cs._id } });
      let counter = 1;
      
      while (slugExists) {
        newSlug = `${baseSlug}-${counter}`;
        slugExists = await CaseStudy.findOne({ slug: newSlug, _id: { $ne: cs._id } });
        counter++;
      }

      if (cs.slug !== newSlug) {
        console.log(`Updating slug for "${cs.name}": ${cs.slug} -> ${newSlug}`);
        cs.slug = newSlug;
        await cs.save();
      } else {
        console.log(`Slug for "${cs.name}" is already correct: ${cs.slug}`);
      }
    }
    
    console.log("All slugs have been updated successfully!");

  } catch (error) {
    console.error("Error fixing slugs:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed.");
    process.exit(0);
  }
}

fixSlugs();
