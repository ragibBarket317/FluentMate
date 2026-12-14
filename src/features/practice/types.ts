import type { Question } from "@/content/types";

export type PracticeSetView = {
  id: string;
  lessonSlug: string;
  lessonTitle: string;
  questions: Question[];
};

export type PracticeResult = {
  score: number;
  pointsEarned: number;
  totalPoints: number;
  correctCount: number;
  totalCount: number;
  practiceMinutesToday: number;
  dailyGoalMinutes: number;
  goalJustReached: boolean;
  streak: number;
};
