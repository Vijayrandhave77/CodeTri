import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import cloudinary from "@/utils/cloudinary";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import generateOptions from "@/utils/helpers/generateOptions";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    
    // Check if the request is json or formdata
    const contentType = request.headers.get("content-type") || "";
    
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const title = formData.get("title") as string;
      const content = formData.get("content") as string;
      const image = formData.get("image") as File | null;
      const meta_title = formData.get("meta_title") as string;
      const meta_description = formData.get("meta_description") as string;
      const slug = formData.get("slug") as string;
      const tags = formData.get("tags") as string;
      const category = formData.get("category") as string;
      const type = formData.get("type") as string;
      const isFeatured = formData.get("isFeatured") === "true";
      const removeImage = formData.get("removeImage") === "true";
  
      let imageUrl = undefined;
  
      if (image && image.size > 0) {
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
  
      const updateData: any = {
        title,
        slug,
        content,
        meta_title,
        meta_description,
        tags: tags ? tags.split(",").map((t) => t.trim()) : [],
        category,
        type: type || "blog",
        isFeatured,
      };
  
      if (imageUrl) {
        updateData.featured_image = imageUrl;
      } else if (removeImage) {
        updateData.featured_image = null;
      }
      
      const isObjectId = mongoose.Types.ObjectId.isValid(id);
      const query = isObjectId ? { _id: id } : { slug: id };

      const updated = await Blog.findOneAndUpdate(query, updateData, { new: true });
      return NextResponse.json({ status: 200, message: "Blog Updated Successfully", data: updated }, { status: 200 });
    } else {
      const body = await request.json();
      const isObjectId = mongoose.Types.ObjectId.isValid(id);
      const query = isObjectId ? { _id: id } : { slug: id };

      const updated = await Blog.findOneAndUpdate(query, body, { new: true });
      return NextResponse.json({ status: 200, message: "Blog Updated Successfully", data: updated }, { status: 200 });
    }
  } catch (error) {
    console.error("DEBUG ID ROUTE PUT", error);
    return NextResponse.json({ status: 400, message: "Update failed" }, { status: 400 });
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

    const blog = await Blog.findOneAndUpdate(
      query,
      { deletedAt: new Date() },
      { new: true },
    );

    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(
      { status: 200, message: "Blog moved to trash" },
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
    const { searchParams } = new URL(req.url);
    const includeRecent = searchParams.get("recent") === "true";

    const type = searchParams.get("type");
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query: any = { deletedAt: null };
    if (isObjectId) {
      query._id = id;
    } else {
      query.slug = id;
    }

    if (type) {
      query.type = type;
    }

    const blog = await Blog.findOne(query);

    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    if (includeRecent) {
      const options = generateOptions(req);
      
      const recentQuery: any = { 
        slug: { $ne: blog.slug }, 
        deletedAt: null 
      };

      if (type) {
        recentQuery.type = type;
      }
      
      const recentBlogs = await (Blog as any).paginate(recentQuery, options);

      return NextResponse.json({ status: 200, data: recentBlogs });
    }

    return NextResponse.json({ status: 200, data: blog });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching blog" },
      { status: 500 },
    );
  }
}
