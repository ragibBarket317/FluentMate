import { Lock } from "lucide-react";
import type { BadgeView } from "@/features/awards/types";
import { cn } from "@/lib/cn";
import { BadgeIcon } from "./badge-icon";

type BadgeTileProps = {
  badge: BadgeView;
};

export function BadgeTile({ badge }: BadgeTileProps) {
  const isEarned = badge.earnedAt !== null;
  return (
    <li className={cn("flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center", !isEarned && "opacity-50")}>
      <span
        className={cn(
          "flex size-16 items-center justify-center rounded-full border-2",
          isEarned ? "border-warning bg-warning/15 text-warning neon-glow" : "border-border text-muted-foreground",
        )}
      >
        {isEarned ? <BadgeIcon name={badge.icon} className="size-8" /> : <Lock className="size-6" aria-hidden />}
      </span>
      <p className="font-semibold">{badge.name}</p>
      <p className="bangla text-xs text-muted-foreground">{badge.description}</p>
      {isEarned ? (
        <p className="text-xs text-success">Earned {badge.earnedAt?.slice(0, 10)}</p>
      ) : (
        <p className="text-xs text-muted-foreground">Locked</p>
      )}
    </li>
  );
}
