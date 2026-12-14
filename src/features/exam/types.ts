import type { Question } from "@/content/types";

export type ExamMode = "conversation" | "quiz";

export type ExamTurn = {
  role: "examiner" | "learner";
  text: string;
  // Only for learner turns: seconds from the examiner's message to the answer.
  answerSeconds?: number;
};

// What one turn of the exam is about.
export type ExamTopic = {
  moduleTitle: string;
  goal: string;
  sampleSentences: string[];
};

export type ExamScores = {
  grammar: number;
  vocabulary: number;
  fluency: number;
  topicCoverage: number;
};

export type ExamMistake = {
  said: string;
  better: string;
  why: string;
};

export type ExamReport = {
  scores: ExamScores;
  comment: string;
  mistakes: ExamMistake[];
};

export type ExamIntroInfo = {
  levelNumber: number;
  levelTitle: string;
  hasGroqKey: boolean;
};

export type ExamStart = {
  examId: string;
  mode: ExamMode;
  levelNumber: number;
  // Shown when the exam fell back to the quiz.
  notice: string | null;
  firstMessage: string | null;
  questions: Question[];
};

export type ExamTurnReply = {
  examinerText: string | null;
};

export type ReportCard = {
  id: string;
  levelNumber: number;
  levelTitle: string;
  cefr: string;
  mode: ExamMode;
  score: number;
  passed: boolean;
  gradeLetter: string;
  passScore: number;
  correctCount: number | null;
  totalCount: number | null;
  report: ExamReport | null;
  finishedAt: string;
};

export type ExamFinish = {
  card: ReportCard;
  xpEarned: number;
  nextLevelNumber: number | null;
};
