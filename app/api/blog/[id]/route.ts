import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import { NextResponse } from "next/server";

interface Params {
  params: {
    id: string;
  };
}

// UPDATE BLOG
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    const body = await request.json();

    const updated = await Blog.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return NextResponse.json(updated);

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Update failed" },
      { status: 400 }
    );
  }
}


export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await context.params; // ✅ FIX HERE

    const blog = await Blog.findByIdAndUpdate(
      id,
      { deletedAt: new Date() },
      { new: true }
    );

    if (!blog) {
      return NextResponse.json(
        { message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Blog moved to trash" },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Delete failed" },
      { status: 400 }
    );
  }
}

// GET BLOG BY ID
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await context.params; // 👈 FIX HERE

    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json(
        { message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(blog);

  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching blog" },
      { status: 500 }
    );
  }
}

