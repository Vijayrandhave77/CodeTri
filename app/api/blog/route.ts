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
    const meta_title = formData.get("meta_title") as string;
    const meta_description = formData.get("meta_description") as string;
    const slugInput = formData.get("slug") as string;
    const tags = formData.get("tags") as string;
    const category = formData.get("category") as string;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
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
        { error: "Blog already exists" },
        { status: 400 }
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
      tags: tags ? tags.split(",").map(t => t.trim()) : [],
      category,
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

export async function GET(req: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const trash = searchParams.get("trash");

    let blogs;

    if (trash === "true") {
      // ✅ Only trashed blogs
      blogs = await Blog.find({ deletedAt: { $ne: null } }).sort({ deletedAt: -1 });
    } else {
      // ✅ Normal blogs
      blogs = await Blog.find({ deletedAt: null }).sort({ createdAt: -1 });
    }

    return NextResponse.json({ data: blogs }, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching blogs" },
      { status: 500 }
    );
  }
}















// export async function POST(req: Request) {
//   try {
//     await dbConnect();

//     const formData = await req.formData();
//     const title = formData.get("title") as string;
//     const content = formData.get("content") as string;
//     const image = formData.get("image") as File;

//     const slug = title.toLowerCase().replace(/\s+/g, "-");

//     let imageUrl = "";

//     if (image) {
//       const bytes = await image.arrayBuffer();
//       const buffer = Buffer.from(bytes);

//       const uploadRes: any = await new Promise((resolve, reject) => {
//         cloudinary.uploader
//           .upload_stream({ folder: "blogs" }, (err, result) => {
//             if (err) reject(err);
//             resolve(result);
//           })
//           .end(buffer);
//       });

//       imageUrl = uploadRes.secure_url;
//     }

//     const blog = await Blog.create({
//       name: title,
//       slug,
//       content,
//       featured_image: imageUrl,
//     });

//     return NextResponse.json(blog, { status: 201 });
//   } catch (error) {
//     console.error("BLOG CREATE ERROR 👉", error);
//     return NextResponse.json(
//       { error: "Blog creation failed" },
//       { status: 500 }
//     );
//   }
// }


