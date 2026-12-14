import "server-only";
import { notFound, redirect } from "next/navigation";
import { course } from "@/content/course";
import { requireSessionUser } from "@/server/auth/session";
import { getReportCards } from "@/server/services/exam-report.service";
import { getPassedSlugs } from "@/server/services/progress.service";
import { getGroqConfig } from "@/server/services/settings.service";
import { areAllLessonsPassed } from "./lib/level-lessons";
import type { ExamIntroInfo, ReportCard } from "./types";

// The exam page opens only when every lesson of the level is passed.
export async function getExamIntro(levelNumber: number): Promise<ExamIntroInfo> {
  const level = course.find((courseLevel) => courseLevel.number === levelNumber);
  if (!level || level.modules.length === 0) {
    notFound();
  }
  const user = await requireSessionUser();
  if (!areAllLessonsPassed(level, await getPassedSlugs(user.id))) {
    redirect("/learn");
  }
  return { levelNumber, levelTitle: level.title, hasGroqKey: (await getGroqConfig(user.id)) !== null };
}

export async function getMyReportCards(): Promise<ReportCard[]> {
  const user = await requireSessionUser();
  return getReportCards(user.id);
}
