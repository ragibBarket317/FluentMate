import type { ExamScores } from "../types";
import { MIN_LEARNER_WORDS, SHORT_TALK_MAX_SCORE } from "./exam-rules";

// Groq gives the four skill scores. The final score is calculated here, so the pass rule is not up to the AI.
const WEIGHTS = { grammar: 0.3, fluency: 0.3, vocabulary: 0.2, topicCoverage: 0.2 };

export function countWords(text: string): number {
  const words = text.trim().split(/\s+/);
  return words[0] === "" ? 0 : words.length;
}

export function calculateExamScore(scores: ExamScores, learnerWordCount: number): number {
  const weighted =
    scores.grammar * WEIGHTS.grammar +
    scores.fluency * WEIGHTS.fluency +
    scores.vocabulary * WEIGHTS.vocabulary +
    scores.topicCoverage * WEIGHTS.topicCoverage;
  const score = Math.round(weighted);
  return learnerWordCount < MIN_LEARNER_WORDS ? Math.min(score, SHORT_TALK_MAX_SCORE) : score;
}
