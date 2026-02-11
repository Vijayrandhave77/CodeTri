import dbConnect from "@/utils/lib/dbConnect";
import Contact from "@/models/Contact";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const body = await req.json();

    const updated = await Contact.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 400 }
    );
  }
}
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    await Contact.findByIdAndUpdate(params.id, {
      deletedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry deleted",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Delete failed" },
      { status: 400 }
    );
  }
}
