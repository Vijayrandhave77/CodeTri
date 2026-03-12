import { NextRequest, NextResponse } from "next/server";
import Testimonial from "@/models/Testimonial";
import dbConnect from "@/utils/lib/dbConnect";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function PUT(request: Request) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await Testimonial.updateMany({ _id: { $in: ids } }, { deletedAt: new Date() });

    return NextResponse.json(
      { status: 200, message: "Testimonials moved to trash" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Move to trash failed" },
      { status: 400 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    await dbConnect();

    const { ids, action } = await request.json();

    if (action === "restore") {
      await Testimonial.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } },
      );
    }

    if (action === "permanent") {
      await Testimonial.deleteMany({
        _id: { $in: ids },
      });
    }

    return NextResponse.json({ status: 200, message: "Action completed" }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Action failed" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const searchParams = req.nextUrl.searchParams;
    const search = searchParams.get("search");
    const options = generateOptions(req);

    const query: any = { deletedAt: { $ne: null } };
    const searchConditions = generateSearchQuery(search, ["name", "designation", "description"]);
    Object.assign(query, searchConditions);

    let testimonials = await (Testimonial as any).paginate(
      query,
      options,
    );

    return NextResponse.json({ status: 200, data: testimonials });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
