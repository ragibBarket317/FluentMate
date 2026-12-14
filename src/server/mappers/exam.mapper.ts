import "server-only";
import { course } from "@/content/course";
import type { LevelExamDocument } from "@/server/models/level-exam.model";
import { EXAM_PASS_SCORE } from "@/features/exam/lib/exam-rules";
import { getGradeLetter } from "@/features/exam/lib/grade-letter";
import type { ReportCard } from "@/features/exam/types";

export function toReportCard(exam: LevelExamDocument): ReportCard {
  const level = course.find((courseLevel) => courseLevel.number === exam.levelNumber);
  return {
    id: exam._id.toString(),
    levelNumber: exam.levelNumber,
    levelTitle: level?.title ?? `Level ${exam.levelNumber}`,
    cefr: level?.cefr ?? "",
    mode: exam.mode,
    score: exam.score,
    passed: exam.passed,
    gradeLetter: getGradeLetter(exam.score),
    passScore: EXAM_PASS_SCORE,
    correctCount: exam.correctCount,
    totalCount: exam.totalCount,
    report: exam.report,
    finishedAt: (exam.finishedAt ?? exam.createdAt).toISOString(),
  };
}
