export const EXAM_PASS_SCORE = 70;

// How many answers the learner gives in the spoken exam.
export const EXAM_TURN_COUNT = 8;

// The learner asks the questions in these turns. In all other turns the examiner asks.
export const LEARNER_ASKS_TURNS: number[] = [3, 6];

// The quiz is the fallback when Groq is not set up or not working.
export const QUIZ_QUESTION_COUNT = 12;
export const QUIZ_SPEAK_COUNT = 3;

// Fewer words than this in the whole conversation can't earn more than SHORT_TALK_MAX_SCORE.
export const MIN_LEARNER_WORDS = 24;
export const SHORT_TALK_MAX_SCORE = 50;

// The exam is saved like a lesson in LessonProgress under this slug, so unlock logic can see it.
export function getExamSlug(levelNumber: number): string {
  return `exam-level-${levelNumber}`;
}
