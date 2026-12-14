import { apiRequest } from "@/lib/api-client";
import type { Answer } from "./lib/grade";
import type { LessonResult } from "./types";

export async function completeLessonRequest(lessonSlug: string, answers: Answer[], durationSeconds: number): Promise<LessonResult> {
  const body = await apiRequest<{ result: LessonResult }>(`/lessons/${lessonSlug}/complete`, {
    method: "POST",
    body: JSON.stringify({ answers, durationSeconds }),
  });
  return body.result;
}
