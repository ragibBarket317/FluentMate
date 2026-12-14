import "server-only";
import type { NextRequest } from "next/server";
import { ACCESS_COOKIE } from "./cookies";

// Mobile sends "Authorization: Bearer <token>", the web sends the access cookie.
export function readAccessToken(request: NextRequest): string | undefined {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) {
    return header.slice("Bearer ".length);
  }
  return request.cookies.get(ACCESS_COOKIE)?.value;
}
