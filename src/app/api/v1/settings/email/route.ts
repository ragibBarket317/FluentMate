import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { updateEmailSettings } from "@/server/services/settings.service";
import { emailSettingsSchema } from "@/features/settings/schemas";

export const PATCH = authRoute(async (request, { user }) => {
  const input = emailSettingsSchema.parse(await request.json());
  const settings = await updateEmailSettings(user, input);
  return NextResponse.json({ settings });
});
