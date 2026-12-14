import { publicRoute } from "@/server/http/api-handler";
import { authResponse, isMobileClient } from "@/server/http/auth-response";
import { refreshTokens } from "@/server/services/auth.service";
import { REFRESH_COOKIE } from "@/server/auth/cookies";

export const POST = publicRoute(async (request) => {
  let refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (isMobileClient(request)) {
    const body = (await request.json()) as { refreshToken?: string };
    refreshToken = body.refreshToken;
  }
  const tokens = await refreshTokens(refreshToken);
  return authResponse(request, tokens);
});
