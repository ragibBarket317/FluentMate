import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { submitExamTurn } from "@/server/services/exam-turn.service";
import { examTurnSchema } from "@/features/exam/schemas";

export const maxDuration = 30;

export const POST = authRoute<RouteContext<"/api/v1/exams/[examId]/turn">>(async (request, { params, user }) => {
  const { examId } = await params;
  const { text, answerSeconds } = examTurnSchema.parse(await request.json());
  const reply = await submitExamTurn(user, { examId, text, answerSeconds });
  return NextResponse.json({ reply });
});
