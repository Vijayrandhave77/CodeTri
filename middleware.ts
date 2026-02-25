import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("adminToken")?.value;

  if (req.nextUrl.pathname.startsWith("/admin")) {
    // Allow access to login and register without token
    if (
      req.nextUrl.pathname === "/admin/login" ||
      req.nextUrl.pathname === "/admin/register"
    ) {
      return NextResponse.next();
    }

    if (!token) {
      console.log("No token found");
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);

      console.log("Token valid");
      return NextResponse.next();
    } catch (err) {
      console.log("Invalid token");
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};


// import { NextRequest, NextResponse } from "next/server";
// import { verifyToken } from "@/utils/lib/jwt";

// export function middleware(req: NextRequest) {
//     // console.log("🔥 Middleware running for:", req.nextUrl.pathname);
//   const token = req.cookies.get("adminToken")?.value;
// console.log("Token:", token);

//   // If accessing admin route
//   if (req.nextUrl.pathname.startsWith("/admin")) {
//     if (!token) {
//       console.log("No token found");
//       return NextResponse.redirect(new URL("/login", req.url));
//     }

//     try {
//       verifyToken(token);
//       console.log("Token valid");
//       return NextResponse.next();
//     } catch (error) {
//       console.log("Invalid token");
//       return NextResponse.redirect(new URL("/login", req.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/admin/:path*"],
// };
