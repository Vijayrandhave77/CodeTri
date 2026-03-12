import dbConnect from "@/utils/lib/dbConnect";
import Contact from "@/models/Contact";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;

    const contact = await Contact.findOne({ _id: params.id, deletedAt: null });
    if (!contact) {
      return NextResponse.json(
        { status: 404, message: "Inquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: 200,
      data: contact,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 400, message: "Fetch failed" },
      { status: 400 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;

    const body = await req.json();

    const updated = await Contact.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return NextResponse.json({
      status: 200,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 400, message: "Update failed" },
      { status: 400 }
    );
  }
}
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const params = await context.params;

    await Contact.findByIdAndUpdate(params.id, {
      deletedAt: new Date(),
    });

    return NextResponse.json({
      status: 200,
      message: "Inquiry deleted",
    });
  } catch (error) {
    return NextResponse.json(
      { status: 400, message: "Delete failed" },
      { status: 400 }
    );
  }
}
