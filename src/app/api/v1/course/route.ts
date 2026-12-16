import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getLevelMapForUser } from "@/server/services/course.service";

export const GET = authRoute(async (_request, { user }) => {
  const levelMap = await getLevelMapForUser(user._id.toString());
  return NextResponse.json({ levelMap });
});
