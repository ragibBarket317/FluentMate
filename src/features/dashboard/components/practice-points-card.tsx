import { Mic } from "lucide-react";
import { Card } from "@/components/ui/card";

type PracticePointsCardProps = {
  practicePoints: number;
};

export function PracticePointsCard({ practicePoints }: PracticePointsCardProps) {
  return (
    <Card className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="font-display text-2xl tracking-wide">Practice points</p>
        <p className="flex items-center gap-1 font-bold text-accent">
          <Mic className="size-5" aria-hidden />
          {practicePoints}
        </p>
      </div>
      <p className="bangla text-sm text-muted-foreground">
        {practicePoints === 0
          ? "কোনো লেসনে Generate extra practice চাপো। বেশি বললে বেশি পয়েন্ট! 🎤"
          : "এক্সট্রা প্র্যাকটিস থেকে জমা। সঠিক উত্তরে ১, সঠিক স্পিকিংয়ে ২ পয়েন্ট। XP থেকে আলাদা। 🎤"}
      </p>
    </Card>
  );
}
