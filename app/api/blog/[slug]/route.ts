import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import { NextResponse } from "next/server";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await dbConnect();

    const blog = await Blog.findOne({ slug: params.slug });

    if (!blog) {
      return Response.json({ message: "Blog not found" }, { status: 404 });
    }

    return Response.json(blog);
  } catch {
    return Response.json({ error: "Error fetching blog" }, { status: 500 });
  }
}


// UPDATE BLOG
export async function PUT(
  request: Request,
  { params }: Params
) {
  try {
    await dbConnect();

    const body = await request.json();
    const blog = await Blog.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return NextResponse.json(blog);
  } catch {
    return NextResponse.json(
      { message: "Update failed" },
      { status: 400 }
    );
  }
}

// DELETE BLOG (SOFT DELETE)
export async function DELETE(
  request: Request,
  { params }: Params
) {
  try {
    await dbConnect();

    await Blog.findByIdAndUpdate(params.id, {
      deletedAt: new Date(),
    });

    return NextResponse.json(
      { message: "Blog deleted" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "Delete failed" },
      { status: 400 }
    );
  }
}
