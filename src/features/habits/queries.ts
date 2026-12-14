import "server-only";
import { requireSessionUser } from "@/server/auth/session";
import { getHabitSummary } from "@/server/services/habit.service";
import type { HabitSummary } from "./types";

export async function getMyHabitSummary(): Promise<HabitSummary> {
  const user = await requireSessionUser();
  return getHabitSummary(user.id);
}
