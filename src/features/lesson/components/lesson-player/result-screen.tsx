import Link from "next/link";
import { Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { LessonResult } from "@/features/lesson/types";
import { GeneratePracticeButton } from "@/features/practice/components/generate-practice-button";
import { RewardSummary } from "./reward-summary";

type ResultScreenProps = {
  result: LessonResult;
  lessonSlug: string;
  onRetry: () => void;
};

export function ResultScreen({ result, lessonSlug, onRetry }: ResultScreenProps) {
  return (
    <Card className="neon-glow space-y-5 text-center">
      <Trophy className={result.passed ? "mx-auto size-14 text-warning" : "mx-auto size-14 text-muted-foreground"} aria-hidden />
      <p className="font-display text-5xl tracking-wide">{result.score}%</p>
      <p className="text-sm text-muted-foreground">
        {result.correctCount} / {result.totalCount} correct · pass mark {result.passScore}%
      </p>
      <p className="bangla text-lg">
        {result.passed
          ? "জিতে গেছো! পরের দরজা খুলে গেছে 🎉"
          : "এবার হলো না, কিন্তু হাল ছাড়লে চলবে না! আরেকবার চেষ্টা করো 💪"}
      </p>
      {result.xpEarned > 0 && <p className="pop-in font-bold text-success">+{result.xpEarned} XP</p>}
      <RewardSummary result={result} />
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        {result.passed && result.nextLessonSlug ? (
          <Button asChild size="lg">
            <Link href={`/learn/${result.nextLessonSlug}`}>Next lesson</Link>
          </Button>
        ) : (
          <Button size="lg" onClick={onRetry}>
            Try again
          </Button>
        )}
        <Button asChild size="lg" variant="secondary">
          <Link href="/learn">Back to map</Link>
        </Button>
      </div>
      <div className="flex justify-center">
        <GeneratePracticeButton lessonSlug={lessonSlug} label="Generate extra practice" />
      </div>
    </Card>
  );
}
