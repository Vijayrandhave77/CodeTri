import { NextRequest, NextResponse } from "next/server";
import CaseStudy from "@/models/CaseStudy";
import dbConnect from "@/utils/lib/dbConnect";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function PUT(request: NextRequest) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await CaseStudy.updateMany({ _id: { $in: ids } }, { deletedAt: new Date() });

    return NextResponse.json(
      { status: 200, message: "Case studies moved to trash" },
      { status: 200 },
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: 400, message: "Move to trash failed" },
      { status: 400 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await dbConnect();

    const { ids, action } = await request.json();

    if (action === "restore") {
      await CaseStudy.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } },
      );
    }

    if (action === "permanent") {
      await CaseStudy.deleteMany({
        _id: { $in: ids },
      });
    }

    return NextResponse.json({ status: 200, message: "Action completed" }, { status: 200 });
  } catch (error: any) {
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
    const searchConditions = generateSearchQuery(search, ["name", "industry", "shortDescription"]);
    Object.assign(query, searchConditions);

    let caseStudies = await (CaseStudy as any).paginate(
      query,
      options,
    );

    return NextResponse.json({ status: 200, data: caseStudies });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
