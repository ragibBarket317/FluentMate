import type { ContentLesson, Question } from "@/content/types";
import { isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";
import { capPracticeSeconds, type ActivityCounters } from "./activity";

type LessonAttempt = {
  lesson: ContentLesson;
  answers: Answer[];
  score: number;
  passed: boolean;
  durationSeconds: number;
};

function countCorrect(questions: Question[], answers: Answer[], type: Question["type"]): number {
  return questions.filter((question, index) => question.type === type && isAnswerCorrect(question, answers[index])).length;
}

// What one finished lesson adds to today's counters.
export function getAttemptCounters({ lesson, answers, score, passed, durationSeconds }: LessonAttempt): ActivityCounters {
  return {
    practiceSeconds: capPracticeSeconds(durationSeconds),
    lessonsPassed: passed ? 1 : 0,
    perfectLessons: score === 100 ? 1 : 0,
    bossesBeaten: passed && lesson.kind === "boss" ? 1 : 0,
    speakCorrect: countCorrect(lesson.questions, answers, "speak"),
    buildCorrect: countCorrect(lesson.questions, answers, "build"),
    listenCorrect: countCorrect(lesson.questions, answers, "listen"),
  };
}
