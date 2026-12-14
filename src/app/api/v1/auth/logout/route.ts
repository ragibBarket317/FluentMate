import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { clearAuthCookies } from "@/server/auth/set-auth-cookies";
import { logoutEverywhere } from "@/server/services/auth.service";

export const POST = authRoute(async (_request, { user }) => {
  await logoutEverywhere(user);
  const response = NextResponse.json({ ok: true });
  clearAuthCookies(response);
  return response;
});
