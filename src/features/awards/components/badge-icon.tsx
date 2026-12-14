import { Clock, Crown, Flame, Footprints, Mic, PenLine, Swords, Target, Trophy, Zap, type LucideIcon } from "lucide-react";
import type { BadgeIcon as BadgeIconName } from "@/features/awards/lib/badge-definitions";

const icons: Record<BadgeIconName, LucideIcon> = {
  footprints: Footprints,
  sword: Swords,
  crown: Crown,
  target: Target,
  mic: Mic,
  pen: PenLine,
  flame: Flame,
  zap: Zap,
  clock: Clock,
  trophy: Trophy,
};

type BadgeIconProps = {
  name: BadgeIconName;
  className?: string;
};

export function BadgeIcon({ name, className }: BadgeIconProps) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden />;
}
