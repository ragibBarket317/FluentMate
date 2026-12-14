import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { completePracticeSet } from "@/server/services/practice.service";
import { completeLessonSchema } from "@/features/lesson/schemas";

export const POST = authRoute<RouteContext<"/api/v1/practice/[setId]/complete">>(async (request, { params, user }) => {
  const { setId } = await params;
  const { answers, durationSeconds } = completeLessonSchema.parse(await request.json());
  const result = await completePracticeSet(user, { setId, answers, durationSeconds });
  return NextResponse.json({ result });
});
