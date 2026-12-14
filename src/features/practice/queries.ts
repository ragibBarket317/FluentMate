import "server-only";
import { requireSessionUser } from "@/server/auth/session";
import { getPracticeSetView } from "@/server/services/practice.service";
import type { PracticeSetView } from "./types";

export async function getMyPracticeSet(setId: string): Promise<PracticeSetView> {
  const user = await requireSessionUser();
  return getPracticeSetView(user.id, setId);
}
