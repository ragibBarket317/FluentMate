import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getPlayableLessonForUser } from "@/server/services/course.service";

export const GET = authRoute<RouteContext<"/api/v1/lessons/[lessonSlug]">>(async (_request, { params, user }) => {
  const { lessonSlug } = await params;
  const playable = await getPlayableLessonForUser(user._id.toString(), lessonSlug);
  return NextResponse.json({ playable });
});
