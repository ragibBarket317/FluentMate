import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { setAuthCookies } from "@/server/auth/set-auth-cookies";
import { toSessionUser } from "@/server/mappers/user.mapper";
import type { UserDocument } from "@/server/models/user.model";

type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

export function isMobileClient(request: NextRequest): boolean {
  return request.headers.get("x-client") === "mobile";
}

// Web gets httpOnly cookies. Mobile (X-Client: mobile) gets the tokens in the body.
export function authResponse(
  request: NextRequest,
  tokens: TokenPair,
  user?: UserDocument,
  status = 200,
): NextResponse {
  const body = user ? { user: toSessionUser(user) } : { ok: true };
  if (isMobileClient(request)) {
    return NextResponse.json({ ...body, ...tokens }, { status });
  }
  const response = NextResponse.json(body, { status });
  setAuthCookies(response, tokens);
  return response;
}
