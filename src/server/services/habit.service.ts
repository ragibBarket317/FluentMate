import "server-only";
import { User } from "@/server/models/user.model";
import { notFound } from "@/server/http/app-error";
import { toCounters, toStreakState } from "@/server/mappers/activity.mapper";
import { getUserToday } from "@/lib/dates";
import { toPracticeMinutes } from "@/features/habits/lib/activity";
import { getVisibleStreak, refillWeeklyFreeze } from "@/features/habits/lib/streak";
import type { HabitSummary } from "@/features/habits/types";
import { getDailyActivity } from "./daily-activity.service";
import { getQuestViews } from "./quest.service";

export async function getHabitSummary(userId: string): Promise<HabitSummary> {
  const user = await User.findById(userId);
  if (!user) {
    throw notFound("We couldn't find your account. Please log in again.");
  }
  const today = getUserToday(user);
  const activity = await getDailyActivity(userId, today);
  const streakState = toStreakState(user);

  return {
    today,
    practiceMinutes: toPracticeMinutes(toCounters(activity).practiceSeconds),
    dailyGoalMinutes: user.dailyGoalMinutes,
    goalDone: activity?.goalReached ?? false,
    streak: getVisibleStreak(streakState, today),
    longestStreak: user.longestStreak,
    freezes: refillWeeklyFreeze(streakState, today).freezes,
    quests: getQuestViews(activity, today),
  };
}
