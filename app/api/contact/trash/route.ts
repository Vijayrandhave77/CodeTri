import { NextRequest, NextResponse } from "next/server";
import Contact from "@/models/Contact";
import dbConnect from "@/utils/lib/dbConnect";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const query: any = { deletedAt: { $ne: null } };
    const searchConditions = generateSearchQuery(search, ["name", "email", "phone", "message"]);
    Object.assign(query, searchConditions);
    
    // Fetch inquiries that have a deletedAt timestamp
    const trashedInquiries = await (Contact as any).paginate(
      query,
      options
    );

    return NextResponse.json({
      success: true,
      data: trashedInquiries,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch trashed inquiries" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    await dbConnect();
    const { ids, action } = await request.json();

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { status: 400, message: "Invalid IDs" },
        { status: 400 }
      );
    }

    if (action === "restore") {
      await Contact.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } }
      );
      return NextResponse.json(
        { status: 200, message: "Inquiries restored successfully" },
        { status: 200 }
      );
    }

    if (action === "permanent") {
      await Contact.deleteMany({ _id: { $in: ids } });
      return NextResponse.json(
        { status: 200, message: "Inquiries permanently deleted" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { status: 400, message: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Bulk action failed" },
      { status: 500 }
    );
  }
}
