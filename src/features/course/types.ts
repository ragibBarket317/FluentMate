import type { LessonKind } from "@/content/types";

export type LessonStatus = "locked" | "open" | "passed";

export type LevelStatus = LessonStatus | "coming";

// Best score per lesson the user has tried. Lessons not in the map were never tried.
export type ProgressRecord = {
  bestScore: number;
  passed: boolean;
};

export type ProgressMap = Record<string, ProgressRecord>;

export type LevelMapLesson = {
  slug: string;
  kind: LessonKind;
  title: string;
  banglaTitle: string;
  status: LessonStatus;
  bestScore: number | null;
};

export type LevelMapModule = {
  slug: string;
  title: string;
  banglaTitle: string;
  goal: string;
  status: LessonStatus;
  lessons: LevelMapLesson[];
};

export type LevelMapExam = {
  status: LessonStatus;
  bestScore: number | null;
};

export type LevelMapLevel = {
  number: number;
  title: string;
  banglaTitle: string;
  cefr: string;
  status: LevelStatus;
  modules: LevelMapModule[];
  exam: LevelMapExam | null;
};

export type NextLesson = {
  slug: string;
  title: string;
  banglaTitle: string;
  moduleTitle: string;
};

export type LevelMap = {
  levels: LevelMapLevel[];
  nextLesson: NextLesson | null;
  // The level whose exam is open and not passed yet (it blocks the next level).
  pendingExamLevel: number | null;
  passedCount: number;
  totalCount: number;
};
