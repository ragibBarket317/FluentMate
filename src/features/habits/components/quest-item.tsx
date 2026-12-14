import { CheckCircle2, Circle } from "lucide-react";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { QuestView } from "@/features/habits/types";

type QuestItemProps = {
  quest: QuestView;
};

export function QuestItem({ quest }: QuestItemProps) {
  return (
    <li className="flex items-center gap-3">
      {quest.done ? (
        <CheckCircle2 className="size-6 shrink-0 text-success" aria-label="Done" />
      ) : (
        <Circle className="size-6 shrink-0 text-muted-foreground" aria-label="Not done" />
      )}
      <div className="min-w-0 flex-1 space-y-1">
        <p className="bangla text-sm">{quest.title}</p>
        <ProgressBar value={quest.value} max={quest.target} label={`${quest.value} of ${quest.target}`} className="h-2" />
      </div>
      <span className="shrink-0 text-sm font-bold text-warning">+{quest.xp} XP</span>
    </li>
  );
}
