import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { finishExam } from "@/server/services/exam-finish.service";
import { completeLessonSchema } from "@/features/lesson/schemas";

// Scoring a whole conversation with Groq can take a while.
export const maxDuration = 45;

export const POST = authRoute<RouteContext<"/api/v1/exams/[examId]/finish">>(async (request, { params, user }) => {
  const { examId } = await params;
  const { answers, durationSeconds } = completeLessonSchema.parse(await request.json());
  const finish = await finishExam(user, { examId, answers, durationSeconds });
  return NextResponse.json({ finish });
});
