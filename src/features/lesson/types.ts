import type { ContentLesson } from "@/content/types";
import type { BadgeView } from "@/features/awards/types";
import type { QuestView } from "@/features/habits/types";

export type PlayableLesson = {
  lesson: ContentLesson;
  moduleTitle: string;
  levelNumber: number;
};

export type LessonResult = {
  score: number;
  passed: boolean;
  passScore: number;
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  totalXp: number;
  nextLessonSlug: string | null;
  practiceMinutesToday: number;
  dailyGoalMinutes: number;
  goalJustReached: boolean;
  streak: number;
  completedQuests: QuestView[];
  newBadges: BadgeView[];
};
