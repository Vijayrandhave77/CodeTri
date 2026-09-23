import cloudinary from "@/utils/cloudinary";
import CaseStudy from "@/models/CaseStudy";
import dbConnect from "@/utils/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await props.params;

    // We can fetch by ID or Slug
    const isObjectId = id.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: id } : { slug: id };
    
    const caseStudy = await CaseStudy.findOne({ ...query, deletedAt: null });

    if (!caseStudy) {
      return NextResponse.json(
        { status: 404, message: "Case Study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ status: 200, data: caseStudy });
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await props.params;

    const formData = await req.formData();
    const name = formData.get("name") as string;
    const slugInput = formData.get("slug") as string;
    const industry = formData.get("industry") as string;
    const shortDescription = formData.get("shortDescription") as string;
    const projectOverview = formData.get("projectOverview") as string;
    const challenge = formData.get("challenge") as string;
    const solution = formData.get("solution") as string;
    const resultsRaw = formData.get("results") as string; 
    const technologyStackRaw = formData.get("technologyStack") as string; 
    const liveUrl = formData.get("liveUrl") as string;
    const image = formData.get("image") as File | null;

    let updateData: any = {
      name,
      industry,
      shortDescription,
      projectOverview,
      challenge,
      solution,
      liveUrl,
    };
    if (slugInput) updateData.slug = slugInput;

    if (resultsRaw) {
        try { updateData.results = JSON.parse(resultsRaw); } catch(e) {}
    }

    if (technologyStackRaw) {
        try { updateData.technologyStack = JSON.parse(technologyStackRaw); } catch(e) {}
    }

    if (image && typeof image !== "string") {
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

      updateData.featured_image = uploadRes.secure_url;
    }

    const updatedCaseStudy = await CaseStudy.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!updatedCaseStudy) {
       return NextResponse.json(
        { status: 404, message: "Case Study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { status: 200, data: updatedCaseStudy, message: "Case Study updated successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: 500, message: error.message || "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await props.params;

    const caseStudy = await CaseStudy.findByIdAndUpdate(
      id,
      { deletedAt: new Date() },
      { new: true }
    );

    if (!caseStudy) {
      return NextResponse.json(
        { status: 404, message: "Case Study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { status: 200, message: "Case Study deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: 500, message: "Server error during deletion" },
      { status: 500 }
    );
  }
}
