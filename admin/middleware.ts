/* eslint-disable @typescript-eslint/no-explicit-any */
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";


export default withAuth(
function middleware(req) {
const role = (req.nextauth.token as any)?.role;
const isAdminArea = req.nextUrl.pathname.startsWith("/admin");
if (isAdminArea && role !== "ADMIN") return NextResponse.redirect(new URL("/", req.url));
return NextResponse.next();
},
{ callbacks: { authorized: ({ token }) => !!token } }
);


export const config = { matcher: ["/admin/:path*"] };