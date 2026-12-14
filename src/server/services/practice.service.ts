import "server-only";
import { askGroqForJson } from "@/server/ai/groq-client";
import { PracticeSet } from "@/server/models/practice-set.model";
import type { UserDocument } from "@/server/models/user.model";
import { toCounters, toStreakState } from "@/server/mappers/activity.mapper";
import { toPracticeSetView } from "@/server/mappers/practice.mapper";
import { badRequest, notFound } from "@/server/http/app-error";
import { getUserToday } from "@/lib/dates";
import { findLesson } from "@/features/course/lib/course-order";
import { isLessonUnlocked } from "@/features/course/lib/unlock";
import { capPracticeSeconds, toPracticeMinutes } from "@/features/habits/lib/activity";
import { getVisibleStreak } from "@/features/habits/lib/streak";
import { getLessonScore, isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";
import { getPracticePoints } from "@/features/practice/lib/points";
import { buildPracticePrompt } from "@/features/practice/lib/build-prompt";
import { parseGeneratedQuestions } from "@/features/practice/lib/parse-questions";
import { getQuestionHeadline } from "@/features/practice/lib/question-headline";
import type { PracticeResult, PracticeSetView } from "@/features/practice/types";
import { addToDailyActivity, updateStreakIfGoalReached } from "./daily-activity.service";
import { findOwned } from "./ownership";
import { getPassedSlugs } from "./progress.service";
import { getGroqConfig, getUserSettings } from "./settings.service";

// How many earlier questions Groq is told to avoid, so "generate more" gives new ones.
const EARLIER_SET_COUNT = 5;

async function getEarlierHeadlines(userId: string, lessonSlug: string): Promise<string[]> {
  const earlierSets = await PracticeSet.find({ userId, lessonSlug }).sort({ createdAt: -1 }).limit(EARLIER_SET_COUNT);
  return earlierSets.flatMap((practiceSet) => practiceSet.questions.map(getQuestionHeadline));
}

// Writes a new set of practice questions with the user's own Groq key. Returns the new set id.
export async function createPracticeSet(user: UserDocument, lessonSlug: string): Promise<string> {
  const location = findLesson(lessonSlug);
  if (!location) {
    throw notFound("This lesson doesn't exist.");
  }
  const userId = user._id.toString();
  if (!isLessonUnlocked(lessonSlug, await getPassedSlugs(userId))) {
    throw badRequest("This lesson is still locked. Finish the lesson before it first.");
  }
  const config = await getGroqConfig(userId);
  if (!config) {
    throw badRequest("Save your Groq API key in Settings first, then generate practice questions.");
  }

  const settings = await getUserSettings(userId);
  const { system, user: userMessage } = buildPracticePrompt({
    lesson: location.lesson,
    cefr: location.level.cefr,
    count: settings.practiceBatchSize,
    earlierHeadlines: await getEarlierHeadlines(userId, lessonSlug),
  });
  const reply = await askGroqForJson(config, [
    { role: "system", content: system },
    { role: "user", content: userMessage },
  ]);
  const questions = parseGeneratedQuestions(reply, settings.practiceBatchSize);
  if (questions.length === 0) {
    throw badRequest("Groq didn't send usable questions this time. Please try again.");
  }
  const practiceSet = await PracticeSet.create({ userId, lessonSlug, questions });
  return practiceSet._id.toString();
}

export async function getPracticeSetView(userId: string, setId: string): Promise<PracticeSetView> {
  const practiceSet = await findOwned(PracticeSet, setId, userId);
  const location = findLesson(practiceSet.lessonSlug);
  if (!location) {
    throw notFound("The lesson of this practice set was removed.");
  }
  return toPracticeSetView(practiceSet, location.lesson.title);
}

type CompletePracticeInput = {
  setId: string;
  answers: Answer[];
  durationSeconds: number;
};

// Practice gives no XP and no unlocks. It adds practice time and practice points (both once per set).
// Practice points are separate from XP: they never change the player level.
export async function completePracticeSet(user: UserDocument, { setId, answers, durationSeconds }: CompletePracticeInput): Promise<PracticeResult> {
  const userId = user._id.toString();
  const practiceSet = await findOwned(PracticeSet, setId, userId);
  const { questions } = practiceSet;

  const isFirstFinish = practiceSet.finishedAt === null;
  if (isFirstFinish) {
    practiceSet.finishedAt = new Date();
    await practiceSet.save();
  }

  const pointsEarned = isFirstFinish ? getPracticePoints(questions, answers) : 0;
  user.practicePoints += pointsEarned;

  const today = getUserToday(user);
  const practiceSeconds = isFirstFinish ? capPracticeSeconds(durationSeconds) : 0;
  const activity = await addToDailyActivity(userId, today, { practiceSeconds });
  const goalJustReached = await updateStreakIfGoalReached(user, activity, today);
  await user.save();

  return {
    score: getLessonScore(questions, answers),
    pointsEarned,
    totalPoints: user.practicePoints,
    correctCount: questions.filter((question, index) => isAnswerCorrect(question, answers[index])).length,
    totalCount: questions.length,
    practiceMinutesToday: toPracticeMinutes(toCounters(activity).practiceSeconds),
    dailyGoalMinutes: user.dailyGoalMinutes,
    goalJustReached,
    streak: getVisibleStreak(toStreakState(user), today),
  };
}
