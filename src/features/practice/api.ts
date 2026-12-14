import { apiRequest } from "@/lib/api-client";
import type { Answer } from "@/features/lesson/lib/grade";
import type { PracticeResult } from "./types";

export async function createPracticeSetRequest(lessonSlug: string): Promise<string> {
  const body = await apiRequest<{ setId: string }>("/practice", {
    method: "POST",
    body: JSON.stringify({ lessonSlug }),
  });
  return body.setId;
}

export async function completePracticeRequest(setId: string, answers: Answer[], durationSeconds: number): Promise<PracticeResult> {
  const body = await apiRequest<{ result: PracticeResult }>(`/practice/${setId}/complete`, {
    method: "POST",
    body: JSON.stringify({ answers, durationSeconds }),
  });
  return body.result;
}
