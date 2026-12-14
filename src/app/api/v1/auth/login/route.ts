import { publicRoute } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { login } from "@/server/services/auth.service";
import { loginSchema } from "@/features/auth/schemas";

export const POST = publicRoute(async (request) => {
  const input = loginSchema.parse(await request.json());
  const { user, tokens } = await login(input);
  return authResponse(request, tokens, user);
});
