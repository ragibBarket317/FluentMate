import { Card } from "@/components/ui/card";
import type { HabitSummary } from "@/features/habits/types";
import { GoalRing } from "./goal-ring";

type DailyGoalCardProps = {
  summary: HabitSummary;
};

export function DailyGoalCard({ summary }: DailyGoalCardProps) {
  const minutesLeft = Math.max(0, summary.dailyGoalMinutes - summary.practiceMinutes);
  return (
    <Card className="flex items-center gap-4">
      <div className="relative" role="img" aria-label={`${summary.practiceMinutes} of ${summary.dailyGoalMinutes} minutes practised today`}>
        <GoalRing value={summary.practiceMinutes} max={summary.dailyGoalMinutes} />
        <span className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl">{summary.practiceMinutes}</span>
          <span className="text-xs text-muted-foreground">/ {summary.dailyGoalMinutes} min</span>
        </span>
      </div>
      <div className="space-y-1">
        <h2 className="font-semibold">Daily goal</h2>
        <p className="bangla text-sm text-muted-foreground">
          {summary.goalDone ? "গোল কমপ্লিট! আজকের তুমি গতকালের তোমার চেয়ে স্মার্ট 🧠" : `আর মাত্র ${minutesLeft} মিনিট! একটা লেসন দিয়ে শুরু করো।`}
        </p>
      </div>
    </Card>
  );
}
