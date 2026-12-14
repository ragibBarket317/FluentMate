import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { LevelMap } from "@/features/course/types";

type ContinueBannerProps = {
  levelMap: LevelMap;
};

export function ContinueBanner({ levelMap }: ContinueBannerProps) {
  const { nextLesson, pendingExamLevel, passedCount, totalCount } = levelMap;
  return (
    <Card className="neon-glow space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Next up</p>
          {nextLesson ? (
            <>
              <p className="font-display text-2xl tracking-wide">{nextLesson.title}</p>
              <p className="bangla text-sm text-muted-foreground">{nextLesson.banglaTitle}</p>
            </>
          ) : pendingExamLevel !== null ? (
            <>
              <p className="font-display text-2xl tracking-wide">Level {pendingExamLevel} exam</p>
              <p className="bangla text-sm text-muted-foreground">সব লেসন শেষ! এবার ফাইনাল স্পিকিং টেস্ট দিয়ে পরের লেভেলের দরজা খোলো 🎤</p>
            </>
          ) : (
            <p className="bangla">সব লেসন শেষ! নতুন লেভেল আসছে, ততক্ষণ পুরনো বসদের সাথে আবার লড়াই করো 🏆</p>
          )}
        </div>
        {nextLesson && (
          <Button asChild size="lg">
            <Link href={`/learn/${nextLesson.slug}`}>Start lesson</Link>
          </Button>
        )}
        {!nextLesson && pendingExamLevel !== null && (
          <Button asChild size="lg">
            <Link href={`/exam/${pendingExamLevel}`}>Start exam</Link>
          </Button>
        )}
      </div>
      <div className="space-y-1">
        <ProgressBar value={passedCount} max={totalCount} label="Course progress" />
        <p className="text-xs text-muted-foreground">
          {passedCount} / {totalCount} lessons passed
        </p>
      </div>
    </Card>
  );
}
