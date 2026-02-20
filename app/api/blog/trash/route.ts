import { NextResponse } from "next/server";
import Blog from "@/models/Blog";
import dbConnect from "@/utils/lib/dbConnect";

export async function PUT(request: Request) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await Blog.updateMany(
      { _id: { $in: ids } },
      { deletedAt: new Date() }
    );

    return NextResponse.json(
      { message: "Blogs moved to trash" },
      { status: 200 }
    );

  } catch {
    return NextResponse.json(
      { message: "Move to trash failed" },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    await dbConnect();

    const { ids, action } = await request.json();

    if (action === "restore") {
      await Blog.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } }
      );
    }

    if (action === "permanent") {
      await Blog.deleteMany({
        _id: { $in: ids },
      });
    }

    return NextResponse.json(
      { message: "Action completed" },
      { status: 200 }
    );

  } catch {
    return NextResponse.json(
      { message: "Action failed" },
      { status: 400 }
    );
  }
}
