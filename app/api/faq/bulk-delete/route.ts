import { NextRequest, NextResponse } from "next/server";
import Faq from "@/models/Faq";
import dbConnect from "@/utils/lib/dbConnect";

export async function DELETE(request: NextRequest) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    await Faq.deleteMany({ _id: { $in: ids } });

    return NextResponse.json(
      { status: 200, message: "FAQs deleted permanently" },
      { status: 200 },
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: 400, message: "Bulk delete failed" },
      { status: 400 },
    );
  }
}
