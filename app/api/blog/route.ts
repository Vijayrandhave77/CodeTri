import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import cloudinary from "@/utils/cloudinary";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";
export async function POST(req: Request) {
  try {
    await dbConnect();

    const formData = await req.formData();
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const image = formData.get("image") as File;
    const meta_title = formData.get("meta_title") as string;
    const meta_description = formData.get("meta_description") as string;
    const slugInput = formData.get("slug") as string;
    const tags = formData.get("tags") as string;
    const category = formData.get("category") as string;
    const type = formData.get("type") as string;
    const isFeatured = formData.get("isFeatured") === "true";

    if (!title || !content) {
      return NextResponse.json(
        { status: 400, error: "Title and content are required" },
        { status: 400 },
      );
    }

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    const existingBlog = await Blog.findOne({ slug });
    if (existingBlog) {
      return NextResponse.json(
        { status: 400, error: "Blog already exists" },
        { status: 400 },
      );
    }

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
      title,
      slug,
      content,
      meta_title,
      meta_description,
      tags: tags ? tags.split(",").map((t) => t.trim()) : [],
      category,
      type: type || "blog",
      featured_image: imageUrl,
      isFeatured,
    });

    return NextResponse.json({ status: 201, message: "Blog Created Successfully", data: blog }, { status: 201 });
  } catch (error) {
    console.error("BLOG CREATE ERROR 👉", error);
    return NextResponse.json(
      { status: 500, error: "Blog creation failed" },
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
    const featured = searchParams.get("featured");

    const query: any = { deletedAt: null };
    if (type) {
      query.type = type;
    }
    
    if (featured === "true") {
      query.isFeatured = true;
    }
    
    // Add search conditions using the helper
    const searchConditions = generateSearchQuery(search, ["category", "tags"]);
    Object.assign(query, searchConditions);

    let blogs = await (Blog as any).paginate(query, options);

    return NextResponse.json({ status: 200, data: blogs });
  } catch (error: any) {
    return NextResponse.json({ status: 500, message: error.message }, { status: 500 });
  }
}
