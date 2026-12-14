import type { Question } from "@/content/types";
import { normalizeText } from "./normalize";
import { SPEAK_PASS_SCORE, getSpeakScore } from "./speak-score";

// Choice and listen answers are the option index. Build answers are typed text.
// Speak answers are what speech recognition heard.
export type Answer = number | string;

export function isAnswerCorrect(question: Question, answer: Answer | undefined): boolean {
  if (answer === undefined) {
    return false;
  }
  switch (question.type) {
    case "choice":
    case "listen":
      return answer === question.answerIndex;
    case "build":
      return typeof answer === "string" && question.answers.some((accepted) => normalizeText(accepted) === normalizeText(answer));
    case "speak":
      return typeof answer === "string" && getSpeakScore(question.sentence, answer) >= SPEAK_PASS_SCORE;
  }
}

export function getLessonScore(questions: Question[], answers: Answer[]): number {
  if (questions.length === 0) {
    return 0;
  }
  const correctCount = questions.filter((question, index) => isAnswerCorrect(question, answers[index])).length;
  return Math.round((correctCount / questions.length) * 100);
}
