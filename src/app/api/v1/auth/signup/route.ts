import { publicRoute } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { signup } from "@/server/services/auth.service";
import { signupSchema } from "@/features/auth/schemas";

export const POST = publicRoute(async (request) => {
  const input = signupSchema.parse(await request.json());
  const { user, tokens } = await signup(input);
  return authResponse(request, tokens, user, 201);
});
