import "server-only";
import type { UserDocument } from "@/server/models/user.model";
import type { SessionUser } from "@/features/user/types";

export type { SessionUser };

export function toSessionUser(user: UserDocument): SessionUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    timezone: user.timezone,
    dailyGoalMinutes: user.dailyGoalMinutes,
    totalXp: user.totalXp,
    practicePoints: user.practicePoints,
  };
}
