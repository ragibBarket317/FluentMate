// Day keys are "YYYY-MM-DD" strings in the user's timezone. Day math is done in UTC to avoid DST surprises.

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getDateKeyInTimeZone(date: Date, timeZone: string): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

function toUtcTime(dateKey: string): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export function addDays(dateKey: string, days: number): string {
  return new Date(toUtcTime(dateKey) + days * ONE_DAY_MS).toISOString().slice(0, 10);
}

export function getDaysBetween(fromKey: string, toKey: string): number {
  return Math.round((toUtcTime(toKey) - toUtcTime(fromKey)) / ONE_DAY_MS);
}

// Weeks start on Monday. Returns the Monday's day key.
export function getWeekStart(dateKey: string): string {
  const weekday = new Date(toUtcTime(dateKey)).getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  return addDays(dateKey, -daysSinceMonday);
}

export function getUserToday(user: { timezone: string }): string {
  return getDateKeyInTimeZone(new Date(), user.timezone);
}
