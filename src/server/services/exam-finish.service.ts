import "server-only";
import { scoreConversation } from "@/server/ai/exam-conversation";
import { LevelExam, type LevelExamDocument } from "@/server/models/level-exam.model";
import type { UserDocument } from "@/server/models/user.model";
import { toReportCard } from "@/server/mappers/exam.mapper";
import { badRequest } from "@/server/http/app-error";
import { getUserToday } from "@/lib/dates";
import { course } from "@/content/course";
import { capPracticeSeconds } from "@/features/habits/lib/activity";
import { XP_REWARDS } from "@/features/habits/lib/xp";
import { getLessonScore, isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";
import { EXAM_PASS_SCORE, EXAM_TURN_COUNT, getExamSlug } from "@/features/exam/lib/exam-rules";
import { calculateExamScore, countWords } from "@/features/exam/lib/exam-score";
import type { ExamFinish } from "@/features/exam/types";
import { addToDailyActivity, updateStreakIfGoalReached } from "./daily-activity.service";
import { findExamLevel } from "./exam-start.service";
import { saveLessonAttempt } from "./lesson-progress.service";
import { findOwned } from "./ownership";
import { getGroqConfig } from "./settings.service";

type FinishExamInput = {
  examId: string;
  answers: Answer[];
  durationSeconds: number;
};

// Fills score, pass and report on the exam. The pass mark is applied here, not by the AI.
async function gradeExam(exam: LevelExamDocument, userId: string, answers: Answer[]): Promise<void> {
  if (exam.mode === "quiz") {
    exam.score = getLessonScore(exam.questions, answers);
    exam.correctCount = exam.questions.filter((question, index) => isAnswerCorrect(question, answers[index])).length;
    exam.totalCount = exam.questions.length;
    return;
  }
  const learnerTurns = exam.turns.filter((turn) => turn.role === "learner");
  if (learnerTurns.length < EXAM_TURN_COUNT) {
    throw badRequest("The conversation isn't finished yet. Answer every question first.");
  }
  const config = await getGroqConfig(userId);
  if (!config) {
    throw badRequest("Your Groq key is missing. Save it in Settings and press finish again.");
  }
  const level = findExamLevel(exam.levelNumber);
  const report = await scoreConversation({ config, cefr: level.cefr, turns: exam.turns, topics: exam.topics });
  const wordCount = learnerTurns.reduce((total, turn) => total + countWords(turn.text), 0);
  exam.report = report;
  exam.score = calculateExamScore(report.scores, wordCount);
}

function getNextLevelNumber(levelNumber: number): number | null {
  const nextLevel = course.find((courseLevel) => courseLevel.number === levelNumber + 1);
  return nextLevel && nextLevel.modules.length > 0 ? nextLevel.number : null;
}

export async function finishExam(user: UserDocument, { examId, answers, durationSeconds }: FinishExamInput): Promise<ExamFinish> {
  const userId = user._id.toString();
  const exam = await findOwned(LevelExam, examId, userId);
  const nextLevelNumber = getNextLevelNumber(exam.levelNumber);
  if (exam.status === "finished") {
    return { card: toReportCard(exam), xpEarned: 0, nextLevelNumber };
  }

  await gradeExam(exam, userId, answers);
  exam.passed = exam.score >= EXAM_PASS_SCORE;
  exam.status = "finished";
  exam.finishedAt = new Date();
  await exam.save();

  const isFirstPass = await saveLessonAttempt({ userId, lessonSlug: getExamSlug(exam.levelNumber), score: exam.score, passed: exam.passed });
  const xpEarned = isFirstPass ? XP_REWARDS.levelExam : 0;
  user.totalXp += xpEarned;

  const today = getUserToday(user);
  const activity = await addToDailyActivity(userId, today, { practiceSeconds: capPracticeSeconds(durationSeconds) });
  await updateStreakIfGoalReached(user, activity, today);
  await user.save();

  return { card: toReportCard(exam), xpEarned, nextLevelNumber };
}
