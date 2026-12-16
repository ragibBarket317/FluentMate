import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getPracticeSetView } from "@/server/services/practice.service";

export const GET = authRoute<RouteContext<"/api/v1/practice/[setId]">>(async (_request, { params, user }) => {
  const { setId } = await params;
  const practiceSet = await getPracticeSetView(user._id.toString(), setId);
  return NextResponse.json({ practiceSet });
});
