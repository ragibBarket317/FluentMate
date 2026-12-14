import { NextResponse, type NextRequest } from "next/server";
import { clearAuthCookies } from "@/server/auth/set-auth-cookies";

export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  clearAuthCookies(response);
  return response;
}
