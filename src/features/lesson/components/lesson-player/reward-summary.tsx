import { Flame, ScrollText } from "lucide-react";
import { ProgressBar } from "@/components/ui/progress-bar";
import { BadgeIcon } from "@/features/awards/components/badge-icon";
import type { LessonResult } from "@/features/lesson/types";

type RewardSummaryProps = {
  result: LessonResult;
};

export function RewardSummary({ result }: RewardSummaryProps) {
  return (
    <div className="space-y-4 text-left">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">
          Daily goal: {Math.min(result.practiceMinutesToday, result.dailyGoalMinutes)} / {result.dailyGoalMinutes} min
        </p>
        <ProgressBar value={result.practiceMinutesToday} max={result.dailyGoalMinutes} label="Daily goal" />
      </div>
      {result.goalJustReached && (
        <p className="pop-in flex items-center gap-2 rounded-lg bg-warning/15 p-3 font-semibold text-warning">
          <Flame className="size-6 fill-current" aria-hidden />
          <span className="bangla">আজকের গোল কমপ্লিট! স্ট্রিক এখন {result.streak} দিন 🔥</span>
        </p>
      )}
      {result.completedQuests.map((quest) => (
        <p key={quest.id} className="pop-in flex items-center gap-2 rounded-lg bg-accent/15 p-3">
          <ScrollText className="size-5 shrink-0 text-accent" aria-hidden />
          <span className="bangla flex-1 text-sm">Quest done: {quest.title}</span>
          <span className="font-bold text-warning">+{quest.xp} XP</span>
        </p>
      ))}
      {result.newBadges.map((badge) => (
        <div key={badge.id} className="pop-in flex items-center gap-3 rounded-lg border-2 border-warning bg-warning/10 p-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-warning/20 text-warning">
            <BadgeIcon name={badge.icon} className="size-6" />
          </span>
          <div>
            <p className="font-semibold">New badge: {badge.name}</p>
            <p className="bangla text-sm text-muted-foreground">{badge.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
