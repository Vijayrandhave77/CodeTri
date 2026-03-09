import { NextRequest, NextResponse } from "next/server";
import Faq from "@/models/Faq";
import dbConnect from "@/utils/lib/dbConnect";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function PUT(request: Request) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await Faq.updateMany({ _id: { $in: ids } }, { deletedAt: new Date() });

    return NextResponse.json(
      { message: "FAQs moved to trash" },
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
      await Faq.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } },
      );
    }

    if (action === "permanent") {
      await Faq.deleteMany({
        _id: { $in: ids },
      });
    }

    return NextResponse.json({ message: "Action completed" }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Action failed" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const query: any = { deletedAt: { $ne: null } };
    const searchConditions = generateSearchQuery(search, ["title", "slug", "type"]);
    Object.assign(query, searchConditions);

    let faqs = await (Faq as any).paginate(
      query,
      options,
    );

    return NextResponse.json({ status: 200, data: faqs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
