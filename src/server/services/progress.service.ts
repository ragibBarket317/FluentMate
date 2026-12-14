import "server-only";
import { LessonProgress } from "@/server/models/lesson-progress.model";
import type { UserDocument } from "@/server/models/user.model";
import { toProgressMap } from "@/server/mappers/progress.mapper";
import { toCounters, toStreakState } from "@/server/mappers/activity.mapper";
import { badRequest, notFound } from "@/server/http/app-error";
import { getUserToday } from "@/lib/dates";
import { findLesson } from "@/features/course/lib/course-order";
import { PASS_SCORE, getNextLessonSlug, isLessonUnlocked, isPassingScore } from "@/features/course/lib/unlock";
import { getLessonScore, isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";
import { getLessonXp } from "@/features/habits/lib/xp";
import { toPracticeMinutes } from "@/features/habits/lib/activity";
import { getAttemptCounters } from "@/features/habits/lib/lesson-activity";
import { getVisibleStreak } from "@/features/habits/lib/streak";
import type { ProgressMap } from "@/features/course/types";
import type { LessonResult } from "@/features/lesson/types";
import { awardNewBadges } from "./badge.service";
import { addToDailyActivity, updateStreakIfGoalReached } from "./daily-activity.service";
import { saveLessonAttempt } from "./lesson-progress.service";
import { awardCompletedQuests } from "./quest.service";

export async function getProgressMap(userId: string): Promise<ProgressMap> {
  return toProgressMap(await LessonProgress.find({ userId }));
}

export async function getPassedSlugs(userId: string): Promise<Set<string>> {
  const records = await LessonProgress.find({ userId, passed: true }).select("lessonSlug");
  return new Set(records.map((record) => record.lessonSlug));
}

type CompleteLessonInput = {
  lessonSlug: string;
  answers: Answer[];
  durationSeconds: number;
};

// The one place that records a finished lesson: result, unlocks, daily activity, streak, XP, quests and badges.
export async function completeLesson(user: UserDocument, { lessonSlug, answers, durationSeconds }: CompleteLessonInput): Promise<LessonResult> {
  const location = findLesson(lessonSlug);
  if (!location) {
    throw notFound("This lesson doesn't exist.");
  }
  const userId = user._id.toString();
  const passedSlugs = await getPassedSlugs(userId);
  if (!isLessonUnlocked(lessonSlug, passedSlugs)) {
    throw badRequest("This lesson is still locked. Finish the lesson before it first.");
  }

  // The server grades again: a score from the browser is never trusted.
  const { lesson } = location;
  const score = getLessonScore(lesson.questions, answers);
  const passed = isPassingScore(lesson.kind, score);
  const isFirstPass = await saveLessonAttempt({ userId, lessonSlug, score, passed });
  if (passed) {
    passedSlugs.add(lessonSlug);
  }

  // XP only for the first pass, so replaying an old lesson can't farm XP.
  const xpBefore = user.totalXp;
  if (isFirstPass) {
    user.totalXp += getLessonXp(lesson.kind);
  }

  const today = getUserToday(user);
  const counters = getAttemptCounters({ lesson, answers, score, passed, durationSeconds });
  const activity = await addToDailyActivity(userId, today, counters);
  const goalJustReached = await updateStreakIfGoalReached(user, activity, today);
  const completedQuests = await awardCompletedQuests(user, activity, today);
  await user.save();
  const newBadges = await awardNewBadges(user);

  return {
    score,
    passed,
    passScore: PASS_SCORE[lesson.kind],
    correctCount: lesson.questions.filter((question, index) => isAnswerCorrect(question, answers[index])).length,
    totalCount: lesson.questions.length,
    xpEarned: user.totalXp - xpBefore,
    totalXp: user.totalXp,
    nextLessonSlug: getNextLessonSlug(passedSlugs),
    practiceMinutesToday: toPracticeMinutes(toCounters(activity).practiceSeconds),
    dailyGoalMinutes: user.dailyGoalMinutes,
    goalJustReached,
    streak: getVisibleStreak(toStreakState(user), today),
    completedQuests,
    newBadges,
  };
}
