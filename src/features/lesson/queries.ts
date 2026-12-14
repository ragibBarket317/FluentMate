import "server-only";
import { notFound, redirect } from "next/navigation";
import { requireSessionUser } from "@/server/auth/session";
import { getPassedSlugs } from "@/server/services/progress.service";
import { findLesson } from "@/features/course/lib/course-order";
import { isLessonUnlocked } from "@/features/course/lib/unlock";
import type { PlayableLesson } from "./types";

// Returns the lesson only when the user has unlocked it. Locked lessons go back to the map.
export async function getPlayableLesson(lessonSlug: string): Promise<PlayableLesson> {
  const location = findLesson(lessonSlug);
  if (!location) {
    notFound();
  }
  const user = await requireSessionUser();
  const passedSlugs = await getPassedSlugs(user.id);
  if (!isLessonUnlocked(lessonSlug, passedSlugs)) {
    redirect("/learn");
  }
  return {
    lesson: location.lesson,
    moduleTitle: location.courseModule.title,
    levelNumber: location.level.number,
  };
}
