import "server-only";
import { badRequest, notFound } from "@/server/http/app-error";
import { buildLevelMap } from "@/features/course/lib/build-level-map";
import { findLesson } from "@/features/course/lib/course-order";
import { isLessonUnlocked } from "@/features/course/lib/unlock";
import type { LevelMap } from "@/features/course/types";
import type { PlayableLesson } from "@/features/lesson/types";
import { getPassedSlugs, getProgressMap } from "./progress.service";

export async function getLevelMapForUser(userId: string): Promise<LevelMap> {
  return buildLevelMap(await getProgressMap(userId));
}

// Same rule as the web lesson page: a locked lesson is not sent to the learner.
export async function getPlayableLessonForUser(userId: string, lessonSlug: string): Promise<PlayableLesson> {
  const location = findLesson(lessonSlug);
  if (!location) {
    throw notFound("We couldn't find this lesson.");
  }
  if (!isLessonUnlocked(lessonSlug, await getPassedSlugs(userId))) {
    throw badRequest("This lesson is still locked. Pass the lesson before it first.");
  }
  return {
    lesson: location.lesson,
    moduleTitle: location.courseModule.title,
    levelNumber: location.level.number,
  };
}
