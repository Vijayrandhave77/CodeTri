import { NextResponse } from "next/server";
import Contact from "@/models/Contact";
import dbConnect from "@/utils/lib/dbConnect";

export async function PUT(request: Request) {
  try {
    await dbConnect();
    const { ids } = await request.json();

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { status: 400, message: "Invalid IDs" },
        { status: 400 }
      );
    }

    await Contact.updateMany(
      { _id: { $in: ids } },
      { deletedAt: new Date() }
    );

    return NextResponse.json(
      { status: 200, message: "Inquiries moved to trash" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Bulk trash failed" },
      { status: 500 }
    );
  }
}
