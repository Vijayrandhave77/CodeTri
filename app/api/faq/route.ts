import Faq from "@/models/Faq";
import dbConnect from "@/utils/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";
import generateSearchQuery from "@/utils/helpers/generateSearchQuery";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const options = generateOptions(req);
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");
    const type = searchParams.get("type");

    const query: any = { deletedAt: null };
    if (type) {
      query.type = type;
    }
    const searchConditions = generateSearchQuery(search, ["title", "slug", "type"]);
    Object.assign(query, searchConditions);

    const faqs = await (Faq as any).paginate(query, options);

    return NextResponse.json({
      status: 200,
      data: faqs,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Failed to fetch FAQs" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    if (!body.slug && body.title) {
      body.slug = body.title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-") + "-" + Date.now();
    } else if (!body.slug) {
        body.slug = "faq-" + Date.now();
    }

    const newFaq = new Faq(body);
    const savedFaq = await newFaq.save();

    return NextResponse.json(
      { status: 201, data: savedFaq, message: "FAQ Created successfully" },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Failed to create FAQ" },
      { status: 400 }
    );
  }
}
