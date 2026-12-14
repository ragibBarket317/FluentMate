import "server-only";
import { LessonProgress } from "@/server/models/lesson-progress.model";

type SaveAttemptInput = {
  userId: string;
  lessonSlug: string;
  score: number;
  passed: boolean;
};

// Saves one attempt. Returns true when this attempt is the first pass of the lesson.
export async function saveLessonAttempt({ userId, lessonSlug, score, passed }: SaveAttemptInput): Promise<boolean> {
  const progress = (await LessonProgress.findOne({ userId, lessonSlug })) ?? new LessonProgress({ userId, lessonSlug });
  const isFirstPass = passed && !progress.passed;
  progress.attempts += 1;
  progress.lastScore = score;
  progress.bestScore = Math.max(progress.bestScore, score);
  if (isFirstPass) {
    progress.passed = true;
    progress.passedAt = new Date();
  }
  await progress.save();
  return isFirstPass;
}
