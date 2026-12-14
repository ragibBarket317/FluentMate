import { Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { XP_PER_PLAYER_LEVEL, getPlayerLevel, getXpIntoLevel } from "@/features/habits/lib/xp";

type XpCardProps = {
  totalXp: number;
};

export function XpCard({ totalXp }: XpCardProps) {
  const playerLevel = getPlayerLevel(totalXp);
  const xpIntoLevel = getXpIntoLevel(totalXp);
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-display text-2xl tracking-wide">Player level {playerLevel}</p>
        <p className="flex items-center gap-1 font-bold text-warning">
          <Zap className="size-5 fill-current" aria-hidden />
          {totalXp} XP
        </p>
      </div>
      <ProgressBar value={xpIntoLevel} max={XP_PER_PLAYER_LEVEL} label="XP to next player level" />
      <p className="text-xs text-muted-foreground">
        {XP_PER_PLAYER_LEVEL - xpIntoLevel} XP to level {playerLevel + 1}
      </p>
    </Card>
  );
}
