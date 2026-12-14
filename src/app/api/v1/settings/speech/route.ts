import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { updateSpeechSettings } from "@/server/services/settings.service";
import { speechSettingsSchema } from "@/features/settings/schemas";

export const PATCH = authRoute(async (request, { user }) => {
  const input = speechSettingsSchema.parse(await request.json());
  const settings = await updateSpeechSettings(user, input);
  return NextResponse.json({ settings });
});
