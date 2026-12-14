import type { LessonKind } from "@/content/types";
import { getExamSlug } from "@/features/exam/lib/exam-rules";
import { getOrderedLessons } from "./course-order";

export const PASS_SCORE: Record<LessonKind, number> = {
  lesson: 70,
  boss: 80,
};

export function isPassingScore(kind: LessonKind, score: number): boolean {
  return score >= PASS_SCORE[kind];
}

// The first lesson is always open. Every other lesson opens when the one before it is passed.
// Because a module's boss comes after its lessons, the next module opens only after the boss.
// The first lesson of a new level also needs the exam of the level before it (saved as a passed slug).
export function getUnlockedSlugs(passedSlugs: Set<string>): Set<string> {
  const unlocked = new Set<string>();
  let previousPassed = true;
  let previousLevelNumber: number | null = null;
  for (const { level, lesson } of getOrderedLessons()) {
    if (previousLevelNumber !== null && level.number !== previousLevelNumber) {
      previousPassed = previousPassed && passedSlugs.has(getExamSlug(previousLevelNumber));
    }
    previousLevelNumber = level.number;
    if (!previousPassed) {
      break;
    }
    unlocked.add(lesson.slug);
    previousPassed = passedSlugs.has(lesson.slug);
  }
  return unlocked;
}

export function isLessonUnlocked(lessonSlug: string, passedSlugs: Set<string>): boolean {
  return getUnlockedSlugs(passedSlugs).has(lessonSlug);
}

export function getNextLessonSlug(passedSlugs: Set<string>): string | null {
  const nextLesson = getOrderedLessons().find(({ lesson }) => !passedSlugs.has(lesson.slug));
  return nextLesson?.lesson.slug ?? null;
}
