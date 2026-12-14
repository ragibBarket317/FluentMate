import Link from "next/link";
import { Flame, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { PracticeResult } from "../types";
import { GeneratePracticeButton } from "./generate-practice-button";

type PracticeResultScreenProps = {
  result: PracticeResult;
  lessonSlug: string;
};

export function PracticeResultScreen({ result, lessonSlug }: PracticeResultScreenProps) {
  return (
    <Card className="neon-glow space-y-5 text-center">
      <Trophy className="mx-auto size-14 text-warning" aria-hidden />
      <p className="font-display text-5xl tracking-wide">{result.score}%</p>
      <p className="text-sm text-muted-foreground">
        {result.correctCount} / {result.totalCount} correct
      </p>
      {result.pointsEarned > 0 && <p className="pop-in font-bold text-accent">+{result.pointsEarned} practice points</p>}
      <p className="bangla text-lg">প্র্যাকটিস যত বেশি, মুখ তত পরিষ্কার! আরেক সেট হয়ে যাক? 💪</p>
      <div className="space-y-1 text-left">
        <p className="text-sm text-muted-foreground">
          Daily goal: {Math.min(result.practiceMinutesToday, result.dailyGoalMinutes)} / {result.dailyGoalMinutes} min
        </p>
        <ProgressBar value={result.practiceMinutesToday} max={result.dailyGoalMinutes} label="Daily goal" />
      </div>
      {result.goalJustReached && (
        <p className="pop-in flex items-center justify-center gap-2 rounded-lg bg-warning/15 p-3 font-semibold text-warning">
          <Flame className="size-6 fill-current" aria-hidden />
          <span className="bangla">আজকের গোল কমপ্লিট! স্ট্রিক এখন {result.streak} দিন 🔥</span>
        </p>
      )}
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:items-start">
        <GeneratePracticeButton lessonSlug={lessonSlug} label="Generate more questions" />
        <Button asChild size="lg" variant="secondary">
          <Link href={`/learn/${lessonSlug}`}>Back to lesson</Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link href="/learn">Back to map</Link>
        </Button>
      </div>
    </Card>
  );
}
