import dbConnect from "@/utils/lib/dbConnect";
import Portfolio from "@/models/Portfolio";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await dbConnect();

    const portfolio = await Portfolio.findOne({
      slug: params.slug,
      deletedAt: null,
    });

    if (!portfolio) {
      return NextResponse.json(
        { success: false, message: "Portfolio not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching portfolio" },
      { status: 500 }
    );
  }
}
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    await Portfolio.findByIdAndUpdate(params.id, {
      deletedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Portfolio deleted",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Delete failed" },
      { status: 400 }
    );
  }
}
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const body = await req.json();

    const updatedPortfolio = await Portfolio.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updatedPortfolio,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 400 }
    );
  }
}