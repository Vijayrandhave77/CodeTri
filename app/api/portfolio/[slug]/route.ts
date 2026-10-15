import dbConnect from "@/utils/lib/dbConnect";
import Portfolio from "@/models/Portfolio";
import cloudinary from "@/utils/cloudinary";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;
    const isObjectId = mongoose.Types.ObjectId.isValid(params.slug);

    const query: any = isObjectId ? { _id: params.slug, deletedAt: null } : { slug: params.slug, deletedAt: null };

    const portfolio = await Portfolio.findOne(query);

    if (!portfolio) {
      return NextResponse.json(
        { success: false, message: "Portfolio not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: 200,
      data: portfolio,
    });
  } catch (error: any) {
    return NextResponse.json(
      { status: 500, message: "Error fetching portfolio" },
      { status: 500 }
    );
  }
}
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;
    const isObjectId = mongoose.Types.ObjectId.isValid(params.slug);
    const query: any = isObjectId ? { _id: params.slug } : { slug: params.slug };

    await Portfolio.findOneAndUpdate(query, {
      deletedAt: new Date(),
    });

    return NextResponse.json({
      status: 200,
      message: "Portfolio deleted",
    });
  } catch (error: any) {
    return NextResponse.json(
      { status: 400, message: "Delete failed" },
      { status: 400 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;

    const formData = await req.formData();
    
    // Extract fields
    const name = formData.get("name") as string;
    const shortDescription = formData.get("shortDescription") as string;
    const projectUrl = formData.get("projectUrl") as string;
    const image = formData.get("image") as File | null;
    const removeImage = formData.get("removeImage") === "true";

    let updateData: any = {};
    if (name) updateData.name = name;
    if (shortDescription) updateData.shortDescription = shortDescription;
    if (projectUrl) updateData.projectUrl = projectUrl;

    // Handle optional image upload
    if (image && image.size > 0) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "portfolio" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      updateData.featured_image = uploadRes.secure_url;
    } else if (removeImage) {
      updateData.featured_image = null;
    }

    const isObjectId = mongoose.Types.ObjectId.isValid(params.slug);
    const query: any = isObjectId ? { _id: params.slug } : { slug: params.slug };

    const updatedPortfolio = await Portfolio.findOneAndUpdate(
      query,
      updateData,
      { new: true }
    );

    if (!updatedPortfolio) {
        return NextResponse.json(
          { status: 404, message: "Portfolio not found" },
          { status: 404 }
        );
    }

    return NextResponse.json({
      status: 200,
      data: updatedPortfolio,
      message: "Portfolio updated successfully"
    });
  } catch (error: any) {
    console.error("PORTFOLIO UPDATE ERROR:", error);
    return NextResponse.json(
      { status: 400, message: error.message || "Update failed" },
      { status: 400 }
    );
  }
}