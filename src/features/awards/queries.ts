import "server-only";
import { requireSessionUser } from "@/server/auth/session";
import { getBadgeCollection } from "@/server/services/badge.service";
import type { BadgeView } from "./types";

export async function getMyBadges(): Promise<BadgeView[]> {
  const user = await requireSessionUser();
  return getBadgeCollection(user.id);
}
