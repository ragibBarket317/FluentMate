import { ScrollText } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { QuestView } from "@/features/habits/types";
import { QuestItem } from "./quest-item";

type QuestCardProps = {
  quests: QuestView[];
};

export function QuestCard({ quests }: QuestCardProps) {
  const doneCount = quests.filter((quest) => quest.done).length;
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold">
          <ScrollText className="size-5 text-accent" aria-hidden />
          Today&apos;s quests
        </h2>
        <span className="text-sm text-muted-foreground">
          {doneCount} / {quests.length}
        </span>
      </div>
      <ul className="space-y-4">
        {quests.map((quest) => (
          <QuestItem key={quest.id} quest={quest} />
        ))}
      </ul>
      <p className="bangla text-xs text-muted-foreground">প্রতিদিন রাত ১২টায় নতুন কোয়েস্ট আসে। লেসন করলেই এগুলো নিজে নিজে এগোয়।</p>
    </Card>
  );
}
