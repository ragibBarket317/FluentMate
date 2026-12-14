import { Flame, Snowflake } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { HabitSummary } from "@/features/habits/types";
import { cn } from "@/lib/cn";

type StreakCardProps = {
  summary: HabitSummary;
};

function getStreakLine(summary: HabitSummary): string {
  if (summary.goalDone) {
    return "আজকের গোল শেষ! স্ট্রিক নিরাপদ, আরাম করে চা খাও ☕";
  }
  if (summary.streak > 0) {
    return "আজ গোল না পূরণ করলে আগুন নিভে যাবে! 😱";
  }
  return "আজ গোল পূরণ করলেই আগুন জ্বলবে 🔥";
}

export function StreakCard({ summary }: StreakCardProps) {
  return (
    <Card className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Streak</h2>
        <span className="flex items-center gap-1 text-xs text-primary" aria-label={`${summary.freezes} streak freeze left`}>
          <Snowflake className="size-4" aria-hidden />
          {summary.freezes} freeze
        </span>
      </div>
      <p className="flex items-center gap-2">
        <Flame className={cn("size-10", summary.streak > 0 ? "fill-current text-warning" : "text-muted-foreground")} aria-hidden />
        <span className="font-display text-5xl tracking-wide">{summary.streak}</span>
        <span className="text-muted-foreground">days</span>
      </p>
      <p className="bangla text-sm text-muted-foreground">{getStreakLine(summary)}</p>
      <p className="text-xs text-muted-foreground">Best: {summary.longestStreak} days</p>
    </Card>
  );
}
