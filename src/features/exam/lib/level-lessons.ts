import type { ContentLevel } from "@/content/types";

export function areAllLessonsPassed(level: ContentLevel, passedSlugs: Set<string>): boolean {
  const lessons = level.modules.flatMap((courseModule) => courseModule.lessons);
  return lessons.every((lesson) => passedSlugs.has(lesson.slug));
}
