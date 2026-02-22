import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { generateToken } from "@/utils/lib/jwt";
import dbConnect from "@/utils/lib/dbConnect";
import Admin from "@/models/Admin";

export async function POST(req: Request) {
  await dbConnect();

  const { email, password } = await req.json();

  const admin = await Admin.findOne({ email });
  if (!admin) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 },
    );
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 },
    );
  }

  const token = generateToken({ id: admin._id, role: admin.role });

  const response = NextResponse.json({
    message: "Login successful",
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
    },
  });

  response.cookies.set("adminToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  return response;
}
