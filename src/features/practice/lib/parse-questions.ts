import type { Question } from "@/content/types";
import { generatedBatchSchema, generatedQuestionSchema } from "../schemas";

// Keeps every question Groq got right and drops the broken ones, so one bad question
// doesn't throw away the whole set.
export function parseGeneratedQuestions(raw: unknown, maxCount: number): Question[] {
  const batch = generatedBatchSchema.safeParse(raw);
  if (!batch.success) {
    return [];
  }
  const questions: Question[] = [];
  for (const item of batch.data.questions) {
    const parsed = generatedQuestionSchema.safeParse(item);
    if (parsed.success) {
      questions.push(parsed.data);
    }
  }
  return questions.slice(0, maxCount);
}
