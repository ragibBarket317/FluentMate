import { apiRequest } from "@/lib/api-client";
import type { Answer } from "@/features/lesson/lib/grade";
import type { ExamFinish, ExamStart, ExamTurnReply } from "./types";

export async function startExamRequest(levelNumber: number): Promise<ExamStart> {
  const body = await apiRequest<{ start: ExamStart }>("/exams", { method: "POST", body: JSON.stringify({ levelNumber }) });
  return body.start;
}

export async function submitExamTurnRequest(examId: string, text: string, answerSeconds: number): Promise<ExamTurnReply> {
  const body = await apiRequest<{ reply: ExamTurnReply }>(`/exams/${examId}/turn`, {
    method: "POST",
    body: JSON.stringify({ text, answerSeconds }),
  });
  return body.reply;
}

// Quiz answers go in `answers`. The spoken exam sends an empty list; the server already has the conversation.
export async function finishExamRequest(examId: string, answers: Answer[], durationSeconds: number): Promise<ExamFinish> {
  const body = await apiRequest<{ finish: ExamFinish }>(`/exams/${examId}/finish`, {
    method: "POST",
    body: JSON.stringify({ answers, durationSeconds }),
  });
  return body.finish;
}
