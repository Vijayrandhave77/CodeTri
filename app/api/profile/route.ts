import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import dbConnect from "@/utils/lib/dbConnect";
import Admin from "@/models/Admin";
import cloudinary from "@/utils/cloudinary";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function GET() {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { payload }: any = await jwtVerify(token, secret);
    const admin = await Admin.findById(payload.id).select("-password");

    return NextResponse.json({
      status: 200,
      data: admin
    });
  } catch (error: any) {
    return NextResponse.json({ status: 500, message: error.message }, { status: 500 });
  }
}

 export async function PUT(req: Request) {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { payload }: any = await jwtVerify(token, secret);
    const adminId = payload.id;

    const formData = await req.formData();

    const name = formData.get("name") as string;
    const password = formData.get("password") as string;
    const image = formData.get("featured_image") as File | null;
    const deleteImage = formData.get("deleteImage") === "true";

    const admin = await Admin.findById(adminId);

    if (!admin) {
      return NextResponse.json({ message: "Admin not found" }, { status: 404 });
    }

    let imageUrl = admin.featured_image || "";

    // DELETE IMAGE
    if (deleteImage && admin.featured_image) {
      try {
        const parts = admin.featured_image.split("/");
        const lastPart = parts[parts.length - 1];
        const folderPart = parts[parts.length - 2];
        const publicId = `${folderPart}/${lastPart.split(".")[0]}`;

        await cloudinary.uploader.destroy(publicId);
        console.log("Old image deleted:", publicId);
      } catch (err) {
        console.error("Cloudinary delete error:", err);
      }

      imageUrl = "";
    }

    // UPLOAD IMAGE
    if (image && image.size > 0) {
      console.log("Uploading image:", image.name);

      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadRes: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "admin" }, (err, result) => {
            if (err) reject(err);
            resolve(result);
          })
          .end(buffer);
      });

      if (uploadRes?.secure_url) {
        imageUrl = uploadRes.secure_url;
        console.log("New image URL:", imageUrl);
      }
    }

    // UPDATE DATA
    const updateData: any = {
      name,
      featured_image: imageUrl,
    };

    if (password) {
      updateData.password = password;
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      adminId,
      updateData,
      { new: true }
    ).select("-password");

    return NextResponse.json({
      status: 200,
      data: updatedAdmin,
    });

  } catch (error: any) {
    console.error("PROFILE UPDATE ERROR 👉", error);

    return NextResponse.json(
      {
        status: 500,
        message: error.message || "Update failed",
      },
      { status: 500 }
    );
  }
}
