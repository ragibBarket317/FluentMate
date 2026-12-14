import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  accessCookieOptions,
  refreshCookieOptions,
} from "@/server/auth/cookies";
import { signTokenPair, verifyToken } from "@/server/auth/tokens";

const AUTH_PAGES = ["/login", "/signup"];

// Optimistic check only. Real checks (tokenVersion) happen in requireSessionUser.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthPage = AUTH_PAGES.includes(pathname);

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const accessPayload = accessToken ? await verifyToken("access", accessToken) : null;
  if (accessPayload) {
    return isAuthPage ? NextResponse.redirect(new URL("/", request.url)) : NextResponse.next();
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const refreshPayload = refreshToken ? await verifyToken("refresh", refreshToken) : null;
  if (!refreshPayload) {
    return isAuthPage ? NextResponse.next() : NextResponse.redirect(new URL("/login", request.url));
  }

  const tokens = await signTokenPair(refreshPayload);
  // Put the new access token on this request too, so the page renders logged in.
  request.cookies.set(ACCESS_COOKIE, tokens.accessToken);
  const response = isAuthPage
    ? NextResponse.redirect(new URL("/", request.url))
    : NextResponse.next({ request });
  response.cookies.set(ACCESS_COOKIE, tokens.accessToken, accessCookieOptions);
  response.cookies.set(REFRESH_COOKIE, tokens.refreshToken, refreshCookieOptions);
  return response;
}

export const config = {
  matcher: ["/((?!api|logout|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp)$).*)"],
};
