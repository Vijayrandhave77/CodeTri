import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import dbConnect from "@/utils/lib/dbConnect";
import Admin from "@/models/Admin";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function GET() {
  await dbConnect();

  const cookieStore = await cookies();
  const token = cookieStore.get("adminToken")?.value;
  if (!token)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { payload }: any = await jwtVerify(token, secret);
  const admin = await Admin.findById(payload.id).select("-password");

  return NextResponse.json(admin);
}

export async function PUT(req: Request) {
  await dbConnect();

  const cookieStore = await cookies();
  const token = cookieStore.get("adminToken")?.value;
  if (!token)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { payload }: any = await jwtVerify(token, secret);

  const body = await req.json();
  const updateData: any = { name: body.name };

  if (body.password) {
    updateData.password = body.password;
  }

  const updatedAdmin = await Admin.findByIdAndUpdate(payload.id, updateData, {
    new: true,
  });

  return NextResponse.json(updatedAdmin);
}
