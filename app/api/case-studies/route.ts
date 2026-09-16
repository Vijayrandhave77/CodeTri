import cloudinary from "@/utils/cloudinary";
import CaseStudy from "@/models/CaseStudy";
import dbConnect from "@/utils/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const query: any = { deletedAt: null };
    const searchConditions = generateSearchQuery(search, ["name", "industry", "shortDescription"]);
    Object.assign(query, searchConditions);

    const caseStudies = await (CaseStudy as any).paginate(query, options);

    return NextResponse.json({
      status: 200,
      data: caseStudies,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Failed to fetch case studies" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();

    const formData = await req.formData();

    const name = formData.get("name") as string;
    const industry = formData.get("industry") as string;
    const shortDescription = formData.get("shortDescription") as string;
    const projectOverview = formData.get("projectOverview") as string;
    const challenge = formData.get("challenge") as string;
    const solution = formData.get("solution") as string;
    const resultsRaw = formData.get("results") as string; // Expecting JSON string
    const technologyStackRaw = formData.get("technologyStack") as string; // Expecting JSON string
    const liveUrl = formData.get("liveUrl") as string;
    
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json(
        { message: "Featured Image is required" },
        { status: 400 },
      );
    }

    let baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    let slug = baseSlug;
    let slugExists = await CaseStudy.findOne({ slug });
    let counter = 1;
    while (slugExists) {
      slug = `${baseSlug}-${counter}`;
      slugExists = await CaseStudy.findOne({ slug });
      counter++;
    }

    let imageUrl = "";

    if (image) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "case-studies" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      imageUrl = uploadRes.secure_url;
    }

    let results = [];
    if (resultsRaw) {
        try { results = JSON.parse(resultsRaw); } catch(e) {}
    }

    let technologyStack = [];
    if (technologyStackRaw) {
        try { technologyStack = JSON.parse(technologyStackRaw); } catch(e) {}
    }

    const caseStudy = await CaseStudy.create({
      name,
      slug,
      industry,
      shortDescription,
      projectOverview,
      challenge,
      solution,
      results,
      technologyStack,
      liveUrl,
      featured_image: imageUrl,
    });

    return NextResponse.json(
      { status: 201, data: caseStudy, message: "Case Study created successfully" },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("CASE STUDY CREATE ERROR:", error);
    return NextResponse.json(
      { status: 500, message: error.message || "Upload failed" },
      { status: 500 },
    );
  }
}
