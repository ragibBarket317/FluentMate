import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { updateProfile } from "@/server/services/settings.service";
import { profileSchema } from "@/features/settings/schemas";

export const PATCH = authRoute(async (request, { user }) => {
  const input = profileSchema.parse(await request.json());
  const settings = await updateProfile(user, input);
  return NextResponse.json({ settings });
});
