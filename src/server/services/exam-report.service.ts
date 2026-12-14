import "server-only";
import { LevelExam } from "@/server/models/level-exam.model";
import { toReportCard } from "@/server/mappers/exam.mapper";
import type { ReportCard } from "@/features/exam/types";

// Newest first. Only finished exams count as report cards.
export async function getReportCards(userId: string): Promise<ReportCard[]> {
  const exams = await LevelExam.find({ userId, status: "finished" }).sort({ finishedAt: -1 });
  return exams.map(toReportCard);
}
