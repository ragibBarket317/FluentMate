import { getDaysBetween, getWeekStart } from "@/lib/dates";

export type StreakState = {
  currentStreak: number;
  longestStreak: number;
  lastGoalDate: string | null;
  freezes: number;
  freezeWeek: string | null;
};

export const MAX_FREEZES = 1;

// One freeze per week. A new week fills it back up.
export function refillWeeklyFreeze(state: StreakState, today: string): StreakState {
  const thisWeek = getWeekStart(today);
  if (state.freezeWeek === thisWeek) {
    return state;
  }
  return { ...state, freezes: MAX_FREEZES, freezeWeek: thisWeek };
}

// Call when the user reaches the daily goal today.
export function recordGoalReached(state: StreakState, today: string): StreakState {
  const refilled = refillWeeklyFreeze(state, today);
  if (refilled.lastGoalDate === today) {
    return refilled;
  }

  let currentStreak = 1;
  let freezes = refilled.freezes;
  if (refilled.lastGoalDate) {
    const gap = getDaysBetween(refilled.lastGoalDate, today);
    if (gap === 1) {
      currentStreak = refilled.currentStreak + 1;
    } else if (gap === 2 && freezes > 0) {
      // Exactly one missed day: a freeze covers it and the streak continues.
      freezes -= 1;
      currentStreak = refilled.currentStreak + 1;
    }
  }

  return {
    ...refilled,
    currentStreak,
    freezes,
    lastGoalDate: today,
    longestStreak: Math.max(refilled.longestStreak, currentStreak),
  };
}

// The streak the user sees today. It stays alive while it can still be continued today.
export function getVisibleStreak(state: StreakState, today: string): number {
  if (!state.lastGoalDate) {
    return 0;
  }
  const gap = getDaysBetween(state.lastGoalDate, today);
  const freezes = refillWeeklyFreeze(state, today).freezes;
  if (gap <= 1 || (gap === 2 && freezes > 0)) {
    return state.currentStreak;
  }
  return 0;
}

export function isGoalDoneToday(state: StreakState, today: string): boolean {
  return state.lastGoalDate === today;
}
