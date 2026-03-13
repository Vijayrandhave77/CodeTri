import dbConnect from "@/utils/lib/dbConnect";
import Testimonial from "@/models/Testimonial";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import cloudinary from "@/utils/cloudinary";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    
    // Parse FormData instead of JSON
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const designation = formData.get("designation") as string;
    const type = formData.get("type") as string;
    const image = formData.get("image") as File | null;
    const removeImage = formData.get("removeImage") === "true";

    let updateData: any = {
      name,
      description,
      designation,
      type
    };

    // Handle new image upload if provided
    if (image && image.size > 0) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "testimonials" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      updateData.featured_image = uploadRes.secure_url;
    } else if (removeImage) {
      updateData.featured_image = null;
    }

    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query = isObjectId ? { _id: id } : { slug: id };

    const updated = await Testimonial.findOneAndUpdate(query, updateData, { new: true });

    if (!updated) {
      return NextResponse.json({ message: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ status: 200, data: updated, message: "Testimonial Updated!" }, { status: 200 });
  } catch (error) {
    console.error("Testimonial Update Error:", error);
    return NextResponse.json({ message: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;

    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query = isObjectId ? { _id: id } : { slug: id };

    const testimonial = await Testimonial.findOneAndUpdate(
      query,
      { deletedAt: new Date() },
      { new: true },
    );

    if (!testimonial) {
      return NextResponse.json({ message: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json(
      { status: 200, message: "Testimonial moved to trash" },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Delete failed" }, { status: 400 });
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    const url = new URL(req.url);
    const type = url.searchParams.get("type");
    
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    let query: any = { deletedAt: null };
    if (isObjectId) {
      query._id = id;
    } else {
      query.slug = id;
    }

    if (type) {
      query.type = type;
    }

    const testimonial = await Testimonial.findOne(query);

    if (!testimonial) {
      return NextResponse.json({ message: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ status: 200, data: testimonial });
  } catch (error) {
    console.error("GET Testimonial ERROR 👉", error);
    return NextResponse.json(
      { message: "Error fetching testimonial" },
      { status: 500 },
    );
  }
}
