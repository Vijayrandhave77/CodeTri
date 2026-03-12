import { NextResponse } from "next/server";
import Testimonial from "@/models/Testimonial";
import dbConnect from "@/utils/lib/dbConnect";

export async function PUT(request: Request) {
  try {
    await dbConnect();
    const { ids } = await request.json();
    await Testimonial.updateMany(
      { _id: { $in: ids } },
      { deletedAt: new Date() },
    );
    return NextResponse.json(
      { status: 200, message: "Testimonials moved to trash" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Bulk delete failed" },
      { status: 400 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    await dbConnect();

    const { ids, action } = await request.json();

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { message: "Invalid IDs" },
        { status: 400 }
      );
    }

    if (action === "restore") {
      await Testimonial.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } }
      );

      return NextResponse.json(
        { status: 200, message: "Testimonials restored" },
        { status: 200 }
      );
    }

    if (action === "permanent") {
      await Testimonial.deleteMany({ _id: { $in: ids } });

      return NextResponse.json(
        { status: 200, message: "Testimonials permanently deleted" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Bulk action failed" },
      { status: 500 }
    );
  }
}
