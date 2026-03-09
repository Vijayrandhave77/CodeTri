import dbConnect from "@/utils/lib/dbConnect";
import Testimonial from "@/models/Testimonial";
import cloudinary from "@/utils/cloudinary";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const formData = await req.formData();
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const image = formData.get("image") as File;
    const designation = formData.get("designation") as string;
    const type = formData.get("type") as string;

    if (!name || !description) {
      return NextResponse.json(
        { error: "Name and description are required" },
        { status: 400 },
      );
    }

    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-") + "-" + Date.now();

    const existingTestimonial = await Testimonial.findOne({ slug });
    if (existingTestimonial) {
      return NextResponse.json(
        { error: "Testimonial with similar name already exists, try modifying it." },
        { status: 400 },
      );
    }

    let imageUrl = "";

    if (image) {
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

      imageUrl = uploadRes.secure_url;
    }

    const testimonial = await Testimonial.create({
      name,
      slug,
      description,
      designation,
      type: type || "testimonial",
      featured_image: imageUrl,
    });

    return NextResponse.json({ status: 201, data: testimonial, message: "Testimonial created successfully" }, { status: 201 });
  } catch (error) {
    console.error("TESTIMONIAL CREATE ERROR 👉", error);
    return NextResponse.json(
      { error: "Testimonial creation failed" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const options = generateOptions(req);

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const search = searchParams.get("search");

    const query: any = { deletedAt: null };
    if (type) {
      query.type = type;
    }

    const searchConditions = generateSearchQuery(search, ["name", "designation", "description"]);
    Object.assign(query, searchConditions);

    let testimonials = await (Testimonial as any).paginate(query, options);

    return NextResponse.json({ status: 200, data: testimonials });
  } catch (error: any) {
    console.error("TESTIMONIAL GET ERROR 👉", error);
    return NextResponse.json({ status: 500, message: error.message }, { status: 500 });
  }
}
