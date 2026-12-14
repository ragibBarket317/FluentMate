import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getSettingsView } from "@/server/services/settings.service";

export const GET = authRoute(async (_request, { user }) => {
  const settings = await getSettingsView(user._id.toString());
  return NextResponse.json({ settings });
});
