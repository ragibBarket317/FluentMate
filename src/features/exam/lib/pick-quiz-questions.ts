import type { ContentLevel, Question } from "@/content/types";
import { QUIZ_QUESTION_COUNT, QUIZ_SPEAK_COUNT } from "./exam-rules";
import { shuffle } from "./shuffle";

// Random questions from every normal lesson of the level. Speaking questions come last, like in a lesson.
export function pickQuizQuestions(level: ContentLevel): Question[] {
  const allQuestions = level.modules.flatMap((courseModule) =>
    courseModule.lessons.filter((lesson) => lesson.kind === "lesson").flatMap((lesson) => lesson.questions),
  );
  const speakQuestions = shuffle(allQuestions.filter((question) => question.type === "speak"));
  const otherQuestions = shuffle(allQuestions.filter((question) => question.type !== "speak"));
  const speakCount = Math.min(QUIZ_SPEAK_COUNT, speakQuestions.length);
  return [...otherQuestions.slice(0, QUIZ_QUESTION_COUNT - speakCount), ...speakQuestions.slice(0, speakCount)];
}
