import { NextResponse } from "next/server";
import Blog from "@/models/Blog";
import dbConnect from "@/utils/lib/dbConnect";

export async function PUT(request:Request) {
    try{
        await dbConnect();
        const {ids}= await request.json();
        await Blog.updateMany(
            {_id:{$in:ids}},
            {deletedAt:new Date()}
        );
        return NextResponse.json(
            { status: 200, message:'Blogs moved to trash'},
            {status:200}
        );
    }catch(error){
        return NextResponse.json({status: 400, message:'bulk delete failed'}, {status:400})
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
      await Blog.updateMany(
        { _id: { $in: ids } },
        { $set: { deletedAt: null } }
      );

      return NextResponse.json(
        { status: 200, message: "Blogs restored" },
        { status: 200 }
      );
    }

    if (action === "permanent") {
      await Blog.deleteMany({ _id: { $in: ids } });

      return NextResponse.json(
        { status: 200, message: "Blogs permanently deleted" },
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