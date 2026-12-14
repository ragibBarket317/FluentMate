import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { startExam } from "@/server/services/exam-start.service";
import { startExamSchema } from "@/features/exam/schemas";

// The first examiner message comes from Groq, so allow a slow answer.
export const maxDuration = 30;

export const POST = authRoute(async (request, { user }) => {
  const { levelNumber } = startExamSchema.parse(await request.json());
  const start = await startExam(user, levelNumber);
  return NextResponse.json({ start });
});
