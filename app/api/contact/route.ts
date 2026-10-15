import dbConnect from "@/utils/lib/dbConnect";
import Contact from "@/models/Contact";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields missing" },
        { status: 400 },
      );
    }

    const inquiry = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json({ success: true, data: inquiry }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Inquiry submission failed" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const query: any = { deletedAt: null };

    // Add search conditions using the helper
    const searchConditions = generateSearchQuery(search, ["name", "email", "phone", "message"]);
    Object.assign(query, searchConditions);

    const inquiries = await (Contact as any).paginate(
      query,
      options,
    );

    return NextResponse.json({
      success: true,
      data: inquiries,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch inquiries" },
      { status: 500 },
    );
  }
}
