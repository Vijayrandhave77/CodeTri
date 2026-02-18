// import { NextResponse } from "next/server";

// import User from "@/models/Admin";
// import dbConnect from "@/utils/lib/dbConnect";
// import bcrypt from "bcryptjs";

// export async function POST(req:any){
//     try{
//         await dbConnect();
//         const {name, email, password} = await req.json();

//         const existingUser = await User.findOne({email});
//         if(existingUser){
//             return
//             NextResponse.json({message: "User already exists"},{status:400});
//         };

//         const hashedPassword = await bcrypt.hash(password,10);
//         const user = await User.create({
//              name,
//             email,
//             password: hashedPassword,
//         } )
//         return NextResponse.json({message:"User register SuccessFully"});
//     }catch(error){
//         return NextResponse.json({error: error.message},{status:500})
//     }
// }

import { NextResponse } from "next/server";
import dbConnect from "@/utils/lib/dbConnect";
import Admin from "@/models/Admin";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return NextResponse.json(
        { message: "Admin already exists" },
        { status: 400 }
      );
    }

    // Create admin
    const newAdmin = await Admin.create({
      name,
      email,
      password, // hashed automatically by pre-save hook
    });

    return NextResponse.json({
      message: "Admin registered successfully",
      admin: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
