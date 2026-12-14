import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { completeLesson } from "@/server/services/progress.service";
import { completeLessonSchema } from "@/features/lesson/schemas";

export const POST = authRoute<RouteContext<"/api/v1/lessons/[lessonSlug]/complete">>(
  async (request, { params, user }) => {
    const { lessonSlug } = await params;
    const { answers, durationSeconds } = completeLessonSchema.parse(await request.json());
    const result = await completeLesson(user, { lessonSlug, answers, durationSeconds });
    return NextResponse.json({ result });
  },
);
