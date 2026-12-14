// Counters for one day of practice. Daily quests and badges read these.
export type ActivityCounters = {
  practiceSeconds: number;
  lessonsPassed: number;
  perfectLessons: number;
  bossesBeaten: number;
  speakCorrect: number;
  buildCorrect: number;
  listenCorrect: number;
};

export const EMPTY_COUNTERS: ActivityCounters = {
  practiceSeconds: 0,
  lessonsPassed: 0,
  perfectLessons: 0,
  bossesBeaten: 0,
  speakCorrect: 0,
  buildCorrect: 0,
  listenCorrect: 0,
};

// A lesson can't count for more than this, so leaving a tab open doesn't fill the daily goal.
export const MAX_SECONDS_PER_LESSON = 20 * 60;

export function capPracticeSeconds(durationSeconds: number): number {
  return Math.min(Math.max(0, Math.round(durationSeconds)), MAX_SECONDS_PER_LESSON);
}

export function toPracticeMinutes(practiceSeconds: number): number {
  return Math.floor(practiceSeconds / 60);
}
