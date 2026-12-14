import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getBadgeCollection } from "@/server/services/badge.service";

export const GET = authRoute(async (_request, { user }) => {
  const badges = await getBadgeCollection(user._id.toString());
  return NextResponse.json({ badges });
});
