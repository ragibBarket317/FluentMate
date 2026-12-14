import "server-only";
import type { DailyActivityDocument } from "@/server/models/daily-activity.model";
import type { UserDocument } from "@/server/models/user.model";
import { toCounters } from "@/server/mappers/activity.mapper";
import { XP_REWARDS } from "@/features/habits/lib/xp";
import { getQuestValue, isQuestDone, pickDailyQuests } from "@/features/habits/lib/quests";
import type { QuestView } from "@/features/habits/types";

export function getQuestViews(activity: DailyActivityDocument | null, today: string): QuestView[] {
  const counters = toCounters(activity);
  return pickDailyQuests(today).map((quest) => ({
    id: quest.id,
    title: quest.title,
    value: Math.min(getQuestValue(quest, counters), quest.target),
    target: quest.target,
    done: isQuestDone(quest, counters),
    xp: XP_REWARDS.dailyQuest,
  }));
}

// Gives XP for quests finished just now. Saves the activity; the caller saves the user.
export async function awardCompletedQuests(
  user: UserDocument,
  activity: DailyActivityDocument,
  today: string,
): Promise<QuestView[]> {
  const newlyDone = getQuestViews(activity, today).filter(
    (quest) => quest.done && !activity.completedQuestIds.includes(quest.id),
  );
  if (newlyDone.length === 0) {
    return [];
  }
  activity.completedQuestIds.push(...newlyDone.map((quest) => quest.id));
  await activity.save();
  user.totalXp += newlyDone.length * XP_REWARDS.dailyQuest;
  return newlyDone;
}
