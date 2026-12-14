import { authRoute } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { changePassword } from "@/server/services/auth.service";
import { changePasswordSchema } from "@/features/settings/schemas";

export const POST = authRoute(async (request, { user }) => {
  const input = changePasswordSchema.parse(await request.json());
  const tokens = await changePassword(user, input);
  return authResponse(request, tokens);
});
