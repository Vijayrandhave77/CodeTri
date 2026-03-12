import dbConnect from "@/utils/lib/dbConnect";
import Faq from "@/models/Faq";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import generateOptions from "@/utils/helpers/generateOptions";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    const body = await request.json();

    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query: any = isObjectId ? { _id: id } : { slug: id };

    const updated = await Faq.findOneAndUpdate(query, body, { new: true });

    return NextResponse.json({ status: 200, data: updated, message: "FAQ Updated successfully" }, { status: 200 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Update failed" }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;

    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query: any = isObjectId ? { _id: id } : { slug: id };

    const faq = await Faq.findOneAndUpdate(
      query,
      { deletedAt: new Date() },
      { new: true },
    );

    if (!faq) {
      return NextResponse.json({ status: 404, message: "FAQ not found" }, { status: 404 });
    }

    return NextResponse.json(
      { status: 200, message: "FAQ moved to trash" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ status: 400, message: "Delete failed" }, { status: 400 });
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();

    const { id } = await context.params;
    const url = new URL(req.url);
    const includeRecent = url.searchParams.get("recent") === "true";

    const type = url.searchParams.get("type");
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    const query: any = { deletedAt: null };
    if (isObjectId) {
      query._id = id;
    } else {
      query.slug = id;
    }

    if (type) {
      query.type = type;
    }

    const faq = await Faq.findOne(query);

    if (!faq) {
      return NextResponse.json({ message: "FAQ not found" }, { status: 404 });
    }

    if (includeRecent) {
      const options = generateOptions(req);
      
      const recentFaqs = await (Faq as any).paginate({ 
        slug: { $ne: faq.slug }, 
        deletedAt: null 
      }, options);

      return NextResponse.json({ status: 200, data: recentFaqs });
    }

    return NextResponse.json({ status: 200, data: faq });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error fetching FAQ" },
      { status: 500 },
    );
  }
}
