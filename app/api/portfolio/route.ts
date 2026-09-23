import cloudinary from "@/utils/cloudinary";
import Portfolio from "@/models/Portfolio";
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

     const query: any = { deletedAt: null };
     const searchConditions = generateSearchQuery(search, ["name", "shortDescription"]);
     Object.assign(query, searchConditions);

    const portfolios = await (Portfolio as any).paginate(query, options);

    return NextResponse.json({
      status: 200,
      data: portfolios,
    });
  } catch (error) {
    return NextResponse.json(
      { status: 500, message: "Failed to fetch portfolio" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();

    const formData = await req.formData();

    const name = formData.get("name") as string;
    const shortDescription = formData.get("shortDescription") as string;
    const projectUrl = formData.get("projectUrl") as string;
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json(
        { message: "Image is required" },
        { status: 400 },
      );
    }

    let baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    let slug = baseSlug;
    let slugExists = await Portfolio.findOne({ slug });
    let counter = 1;
    while (slugExists) {
      slug = `${baseSlug}-${counter}`;
      slugExists = await Portfolio.findOne({ slug });
      counter++;
    }

    let imageUrl = "";

    if (image) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "portfolio" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      imageUrl = uploadRes.secure_url;
    }

    const portfolio = await Portfolio.create({
      name,
      slug,
      shortDescription,
      projectUrl,
      featured_image: imageUrl,
    });

    return NextResponse.json(
      { status: 201, data: portfolio, message: "Portfolio item created successfully" },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("PORTFOLIO CREATE ERROR:", error);
    return NextResponse.json(
      { status: 500, message: error.message || "Upload failed" },
      { status: 500 },
    );
  }
}
