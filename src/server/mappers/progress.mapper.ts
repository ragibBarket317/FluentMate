import "server-only";
import type { LessonProgressDocument } from "@/server/models/lesson-progress.model";
import type { ProgressMap } from "@/features/course/types";

export function toProgressMap(records: LessonProgressDocument[]): ProgressMap {
  const progress: ProgressMap = {};
  for (const record of records) {
    progress[record.lessonSlug] = { bestScore: record.bestScore, passed: record.passed };
  }
  return progress;
}
