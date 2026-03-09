import dbConnect from "@/utils/lib/dbConnect";
import Portfolio from "@/models/Portfolio";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { ids } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { message: "No IDs provided" },
        { status: 400 }
      );
    }

    const result = await Portfolio.updateMany(
      { _id: { $in: ids } },
      { deletedAt: new Date() }
    );

    return NextResponse.json(
      { message: "Portfolios moved to trash", count: result.modifiedCount },
      { status: 200 }
    );
  } catch (error) {
    console.error("PORTFOLIO BULK DELETE ERROR:", error);
    return NextResponse.json(
      { message: "Bulk delete failed" },
      { status: 500 }
    );
  }
}
