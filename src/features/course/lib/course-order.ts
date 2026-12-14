import { course } from "@/content/course";
import type { ContentLesson, ContentLevel, ContentModule } from "@/content/types";

export type LessonLocation = {
  level: ContentLevel;
  courseModule: ContentModule;
  lesson: ContentLesson;
};

// Every lesson of the course in the order the learner must take them.
export function getOrderedLessons(): LessonLocation[] {
  const ordered: LessonLocation[] = [];
  for (const level of course) {
    for (const courseModule of level.modules) {
      for (const lesson of courseModule.lessons) {
        ordered.push({ level, courseModule, lesson });
      }
    }
  }
  return ordered;
}

export function findLesson(lessonSlug: string): LessonLocation | null {
  return getOrderedLessons().find((location) => location.lesson.slug === lessonSlug) ?? null;
}
