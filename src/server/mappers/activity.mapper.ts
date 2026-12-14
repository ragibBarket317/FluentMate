import "server-only";
import type { DailyActivityDocument } from "@/server/models/daily-activity.model";
import type { UserDocument } from "@/server/models/user.model";
import { EMPTY_COUNTERS, type ActivityCounters } from "@/features/habits/lib/activity";
import type { StreakState } from "@/features/habits/lib/streak";

export function toCounters(activity: DailyActivityDocument | null): ActivityCounters {
  if (!activity) {
    return EMPTY_COUNTERS;
  }
  return {
    practiceSeconds: activity.practiceSeconds,
    lessonsPassed: activity.lessonsPassed,
    perfectLessons: activity.perfectLessons,
    bossesBeaten: activity.bossesBeaten,
    speakCorrect: activity.speakCorrect,
    buildCorrect: activity.buildCorrect,
    listenCorrect: activity.listenCorrect,
  };
}

export function toStreakState(user: UserDocument): StreakState {
  return {
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak,
    lastGoalDate: user.lastGoalDate,
    freezes: user.streakFreezes,
    freezeWeek: user.freezeWeek,
  };
}

export function applyStreakState(user: UserDocument, state: StreakState): void {
  user.currentStreak = state.currentStreak;
  user.longestStreak = state.longestStreak;
  user.lastGoalDate = state.lastGoalDate;
  user.streakFreezes = state.freezes;
  user.freezeWeek = state.freezeWeek;
}
