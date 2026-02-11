import dbConnect from "@/utils/lib/dbConnect";
import Contact from "@/models/Contact";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields missing" },
        { status: 400 }
      );
    }

    const inquiry = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      { success: true, data: inquiry },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Inquiry submission failed" },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    await dbConnect();

    const inquiries = await Contact.find({
      deletedAt: null,
    }).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: inquiries,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}