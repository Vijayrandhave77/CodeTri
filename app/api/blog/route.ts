import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import cloudinary from "@/utils/cloudinary";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const formData = await req.formData();
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const image = formData.get("image") as File;

    const slug = title.toLowerCase().replace(/\s+/g, "-");

    let imageUrl = "";

    if (image) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "blogs" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      imageUrl = uploadRes.secure_url;
    }

    const blog = await Blog.create({
      name: title,
      slug,
      content,
      featured_image: imageUrl,
    });

    return NextResponse.json(blog, { status: 201 });
  } catch (error) {
    console.error("BLOG CREATE ERROR 👉", error);
    return NextResponse.json(
      { error: "Blog creation failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();

    const blogs = await Blog.find({ deletedAt: null });

    return NextResponse.json({
      success: true,
      data: blogs,
    });
  } catch (error: any) {
    console.error("BLOG FETCH ERROR 👉", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}
