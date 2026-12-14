import type { Question } from "@/content/types";
import { isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";

// Practice points are separate from XP. Speaking is worth more because it is the hardest part.
export const PRACTICE_POINTS = {
  correctAnswer: 1,
  correctSpeakAnswer: 2,
} as const;

export function getPracticePoints(questions: Question[], answers: Answer[]): number {
  let points = 0;
  questions.forEach((question, index) => {
    if (!isAnswerCorrect(question, answers[index])) {
      return;
    }
    points += question.type === "speak" ? PRACTICE_POINTS.correctSpeakAnswer : PRACTICE_POINTS.correctAnswer;
  });
  return points;
}
