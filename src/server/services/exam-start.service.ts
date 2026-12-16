import "server-only";
import { course } from "@/content/course";
import { askExaminer } from "@/server/ai/exam-conversation";
import { LevelExam } from "@/server/models/level-exam.model";
import type { UserDocument } from "@/server/models/user.model";
import { AppError, badRequest, notFound } from "@/server/http/app-error";
import { EXAM_TURN_COUNT } from "@/features/exam/lib/exam-rules";
import { areAllLessonsPassed } from "@/features/exam/lib/level-lessons";
import { pickExamTopics } from "@/features/exam/lib/pick-topics";
import { pickQuizQuestions } from "@/features/exam/lib/pick-quiz-questions";
import type { ExamIntroInfo, ExamStart } from "@/features/exam/types";
import { getPassedSlugs } from "./progress.service";
import { getGroqConfig } from "./settings.service";

export function findExamLevel(levelNumber: number) {
  const level = course.find((courseLevel) => courseLevel.number === levelNumber);
  if (!level || level.modules.length === 0) {
    throw notFound("This level has no exam yet.");
  }
  return level;
}

export async function assertAllLessonsPassed(userId: string, levelNumber: number): Promise<void> {
  const level = findExamLevel(levelNumber);
  const passedSlugs = await getPassedSlugs(userId);
  if (!areAllLessonsPassed(level, passedSlugs)) {
    throw badRequest("Finish every lesson and boss of this level first, then take the exam.");
  }
}

async function startQuiz(userId: string, levelNumber: number, notice: string | null): Promise<ExamStart> {
  const questions = pickQuizQuestions(findExamLevel(levelNumber));
  const exam = await LevelExam.create({ userId, levelNumber, mode: "quiz", questions });
  return { examId: exam._id.toString(), mode: "quiz", levelNumber, notice, firstMessage: null, questions };
}

async function startConversation(userId: string, levelNumber: number): Promise<ExamStart> {
  const config = await getGroqConfig(userId);
  if (!config) {
    throw badRequest("No Groq key saved.");
  }
  const level = findExamLevel(levelNumber);
  const topics = pickExamTopics(level, EXAM_TURN_COUNT);
  const firstMessage = await askExaminer({ config, cefr: level.cefr, levelTitle: level.title, turns: [], turnNumber: 1, topic: topics[0] });
  const exam = await LevelExam.create({
    userId,
    levelNumber,
    mode: "conversation",
    topics,
    turns: [{ role: "examiner", text: firstMessage }],
  });
  return { examId: exam._id.toString(), mode: "conversation", levelNumber, notice: null, firstMessage, questions: [] };
}

// Starts the spoken exam. Without a Groq key, or when Groq fails right at the start, the learner gets the quiz instead.
export async function startExam(user: UserDocument, levelNumber: number): Promise<ExamStart> {
  const userId = user._id.toString();
  await assertAllLessonsPassed(userId, levelNumber);
  if (!(await getGroqConfig(userId))) {
    return startQuiz(userId, levelNumber, "No Groq key is saved, so this is the quiz version of the exam. Add a key in Settings for the speaking exam.");
  }
  try {
    return await startConversation(userId, levelNumber);
  } catch (error) {
    if (error instanceof AppError) {
      return startQuiz(userId, levelNumber, `Groq didn't answer (${error.message}) so this is the quiz version of the exam.`);
    }
    throw error;
  }
}

// What the exam intro screen needs. The exam opens only when every lesson of the level is passed.
export async function getExamIntroForUser(userId: string, levelNumber: number): Promise<ExamIntroInfo> {
  await assertAllLessonsPassed(userId, levelNumber);
  const level = findExamLevel(levelNumber);
  return { levelNumber, levelTitle: level.title, hasGroqKey: (await getGroqConfig(userId)) !== null };
}
