import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { updateAiSettings } from "@/server/services/settings.service";
import { aiSettingsSchema } from "@/features/settings/schemas";

export const PATCH = authRoute(async (request, { user }) => {
  const input = aiSettingsSchema.parse(await request.json());
  const settings = await updateAiSettings(user, input);
  return NextResponse.json({ settings });
});
