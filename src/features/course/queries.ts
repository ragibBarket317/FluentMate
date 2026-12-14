import "server-only";
import { requireSessionUser } from "@/server/auth/session";
import { getProgressMap } from "@/server/services/progress.service";
import { buildLevelMap } from "./lib/build-level-map";
import type { LevelMap } from "./types";

export async function getLevelMap(): Promise<LevelMap> {
  const user = await requireSessionUser();
  const progress = await getProgressMap(user.id);
  return buildLevelMap(progress);
}
