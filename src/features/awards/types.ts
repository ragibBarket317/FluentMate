import type { BadgeIcon } from "./lib/badge-definitions";

export type BadgeView = {
  id: string;
  name: string;
  description: string;
  icon: BadgeIcon;
  earnedAt: string | null;
};
