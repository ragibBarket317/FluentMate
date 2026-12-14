import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ExamFinish } from "../types";
import { ReportCardView } from "./report-card-view";

type ExamResultViewProps = {
  finish: ExamFinish;
  onRetry: () => void;
};

export function ExamResultView({ finish, onRetry }: ExamResultViewProps) {
  const { card, xpEarned, nextLevelNumber } = finish;
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <p className="bangla pop-in text-center text-lg">
        {card.passed
          ? "দারুণ! লেভেল পাস। পরের লেভেলের দরজা খুলে গেছে 🎉"
          : "এবার হলো না, কিন্তু রিপোর্ট কার্ডের ভুলগুলো দেখে আবার চেষ্টা করো 💪"}
      </p>
      {xpEarned > 0 && <p className="pop-in text-center font-bold text-success">+{xpEarned} XP</p>}
      <ReportCardView card={card} />
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        {!card.passed && (
          <Button size="lg" onClick={onRetry}>
            Try again
          </Button>
        )}
        <Button asChild size="lg" variant={card.passed ? "primary" : "secondary"}>
          <Link href="/learn">{card.passed && nextLevelNumber !== null ? `Go to Level ${nextLevelNumber}` : "Back to map"}</Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link href="/report-cards">All report cards</Link>
        </Button>
      </div>
    </div>
  );
}
