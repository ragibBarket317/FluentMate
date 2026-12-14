import type { LessonKind } from "@/content/types";

export const XP_REWARDS = {
  lesson: 10,
  boss: 50,
  levelExam: 200,
  dailyQuest: 20,
} as const;

export const XP_PER_PLAYER_LEVEL = 150;

export function getLessonXp(kind: LessonKind): number {
  return kind === "boss" ? XP_REWARDS.boss : XP_REWARDS.lesson;
}

export function getPlayerLevel(totalXp: number): number {
  return Math.floor(totalXp / XP_PER_PLAYER_LEVEL) + 1;
}

export function getXpIntoLevel(totalXp: number): number {
  return totalXp % XP_PER_PLAYER_LEVEL;
}
