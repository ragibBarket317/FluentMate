import "server-only";
import { DailyActivity, type DailyActivityDocument } from "@/server/models/daily-activity.model";
import type { UserDocument } from "@/server/models/user.model";
import { applyStreakState, toCounters, toStreakState } from "@/server/mappers/activity.mapper";
import { toPracticeMinutes, type ActivityCounters } from "@/features/habits/lib/activity";
import { recordGoalReached } from "@/features/habits/lib/streak";

export function getDailyActivity(userId: string, date: string): Promise<DailyActivityDocument | null> {
  return DailyActivity.findOne({ userId, date });
}

export async function addToDailyActivity(
  userId: string,
  date: string,
  increments: Partial<ActivityCounters>,
): Promise<DailyActivityDocument> {
  const activity = await DailyActivity.findOneAndUpdate(
    { userId, date },
    { $inc: increments },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );
  return activity;
}

// Marks today's goal as reached (once) and moves the streak forward. Saves the activity;
// the caller saves the user.
export async function updateStreakIfGoalReached(
  user: UserDocument,
  activity: DailyActivityDocument,
  today: string,
): Promise<boolean> {
  const practiceMinutes = toPracticeMinutes(toCounters(activity).practiceSeconds);
  if (activity.goalReached || practiceMinutes < user.dailyGoalMinutes) {
    return false;
  }
  activity.goalReached = true;
  await activity.save();
  applyStreakState(user, recordGoalReached(toStreakState(user), today));
  return true;
}
