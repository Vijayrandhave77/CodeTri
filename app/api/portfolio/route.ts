import cloudinary from "@/utils/cloudinary";
import Portfolio from "@/models/Portfolio";
import dbConnect from "@/utils/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import generateOptions from "@/utils/helpers/generateOptions";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

     const options = generateOptions(req);

    const portfolios = await (Portfolio as any).paginate({ deletedAt: null }, options);

    return NextResponse.json({
      success: true,
      data: portfolios,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch portfolio" },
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

    const slug = name.toLowerCase().replace(/\s+/g, "-");

    let imageUrl = "";

    if (image) {
      const buffer = Buffer.from(await image.arrayBuffer());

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
      image: imageUrl,
    });

    return NextResponse.json(
      { success: true, data: portfolio },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Upload failed" },
      { status: 500 },
    );
  }
}
