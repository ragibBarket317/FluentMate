import "server-only";
import { DailyActivity } from "@/server/models/daily-activity.model";
import { LessonProgress } from "@/server/models/lesson-progress.model";
import { UserBadge } from "@/server/models/user-badge.model";
import type { UserDocument } from "@/server/models/user.model";
import { course } from "@/content/course";
import { findLesson } from "@/features/course/lib/course-order";
import { getExamSlug } from "@/features/exam/lib/exam-rules";
import { badgeDefinitions, getNewlyEarnedBadges, type BadgeStats } from "@/features/awards/lib/badge-definitions";
import type { BadgeView } from "@/features/awards/types";

function countCompletedLevels(passedSlugs: Set<string>): number {
  return course.filter((level) => {
    const lessons = level.modules.flatMap((courseModule) => courseModule.lessons);
    // A level is completed after its lessons and its exam are passed.
    return lessons.length > 0 && lessons.every((lesson) => passedSlugs.has(lesson.slug)) && passedSlugs.has(getExamSlug(level.number));
  }).length;
}

async function sumActivity(user: UserDocument) {
  const [totals] = await DailyActivity.aggregate<{ perfectLessons: number; speakCorrect: number; buildCorrect: number; practiceSeconds: number }>([
    { $match: { userId: user._id } },
    {
      $group: {
        _id: null,
        perfectLessons: { $sum: "$perfectLessons" },
        speakCorrect: { $sum: "$speakCorrect" },
        buildCorrect: { $sum: "$buildCorrect" },
        practiceSeconds: { $sum: "$practiceSeconds" },
      },
    },
  ]);
  return totals ?? { perfectLessons: 0, speakCorrect: 0, buildCorrect: 0, practiceSeconds: 0 };
}

async function getBadgeStats(user: UserDocument): Promise<BadgeStats> {
  const passedRecords = await LessonProgress.find({ userId: user._id, passed: true }).select("lessonSlug");
  const passedSlugs = new Set(passedRecords.map((record) => record.lessonSlug));
  const bossesBeaten = [...passedSlugs].filter((slug) => findLesson(slug)?.lesson.kind === "boss").length;
  const totals = await sumActivity(user);
  return {
    lessonsPassed: [...passedSlugs].filter((slug) => findLesson(slug) !== null).length,
    bossesBeaten,
    levelsCompleted: countCompletedLevels(passedSlugs),
    perfectLessons: totals.perfectLessons,
    speakCorrect: totals.speakCorrect,
    buildCorrect: totals.buildCorrect,
    practiceMinutes: Math.floor(totals.practiceSeconds / 60),
    longestStreak: user.longestStreak,
    totalXp: user.totalXp,
  };
}

// Checked after every completed lesson. Returns only the badges earned just now.
export async function awardNewBadges(user: UserDocument): Promise<BadgeView[]> {
  const earned = await UserBadge.find({ userId: user._id }).select("badgeId");
  const earnedIds = new Set(earned.map((badge) => badge.badgeId));
  const newBadges = getNewlyEarnedBadges(await getBadgeStats(user), earnedIds);
  const earnedAt = new Date();
  await UserBadge.insertMany(newBadges.map((badge) => ({ userId: user._id, badgeId: badge.id, earnedAt })));
  return newBadges.map(({ id, name, description, icon }) => ({ id, name, description, icon, earnedAt: earnedAt.toISOString() }));
}

export async function getBadgeCollection(userId: string): Promise<BadgeView[]> {
  const earned = await UserBadge.find({ userId });
  const earnedAtById = new Map(earned.map((badge) => [badge.badgeId, badge.earnedAt.toISOString()]));
  return badgeDefinitions.map(({ id, name, description, icon }) => ({
    id,
    name,
    description,
    icon,
    earnedAt: earnedAtById.get(id) ?? null,
  }));
}
