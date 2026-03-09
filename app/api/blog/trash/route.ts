import { NextRequest, NextResponse } from "next/server";
import Blog from "@/models/Blog";
import dbConnect from "@/utils/lib/dbConnect";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function PUT(request: Request) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await Blog.updateMany({ _id: { $in: ids } }, { deletedAt: new Date() });

    return NextResponse.json(
      { status: 200, message: "Blogs moved to trash" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { status: 400, message: "Move to trash failed" },
      { status: 400 },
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
        { $set: { deletedAt: null } },
      );
    }

    if (action === "permanent") {
      await Blog.deleteMany({
        _id: { $in: ids },
      });
    }

    return NextResponse.json({ status: 200, message: "Action completed" }, { status: 200 });
  } catch {
    return NextResponse.json({ status: 400, message: "Action failed" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const searchParams = req.nextUrl.searchParams;
    const options = generateOptions(req);
    const search = searchParams.get("search");

    const query: any = { deletedAt: { $ne: null } };
    const searchConditions = generateSearchQuery(search, ["title", "content", "category", "tags"]);
    Object.assign(query, searchConditions);

    let blogs = await (Blog as any).paginate(
      query,
      options,
    );

    return NextResponse.json({ status: 200, data: blogs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
