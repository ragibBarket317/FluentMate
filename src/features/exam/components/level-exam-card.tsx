import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { LevelMapExam } from "@/features/course/types";
import { EXAM_PASS_SCORE } from "../lib/exam-rules";

type LevelExamCardProps = {
  levelNumber: number;
  exam: LevelMapExam;
};

export function LevelExamCard({ levelNumber, exam }: LevelExamCardProps) {
  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 border-accent/60">
      <div className="flex items-center gap-3">
        <GraduationCap className="size-8 text-accent" aria-hidden />
        <div>
          <h3 className="font-display text-xl tracking-wide">Level {levelNumber} exam</h3>
          <p className="bangla text-sm text-muted-foreground">
            {exam.status === "locked" && "লেভেলের সব লেসন আর বস পাস করলে এক্সাম খুলবে 🔐"}
            {exam.status === "open" && `স্পিকিং ইন্টারভিউ। পাস করতে ${EXAM_PASS_SCORE}% লাগবে, পাস করলে পরের লেভেল খুলবে।`}
            {exam.status === "passed" && `পাস করেছ! সেরা স্কোর ${exam.bestScore}%`}
          </p>
        </div>
      </div>
      {exam.status !== "locked" && (
        <Button asChild variant={exam.status === "open" ? "primary" : "secondary"}>
          <Link href={`/exam/${levelNumber}`}>{exam.status === "open" ? "Start exam" : "Retake exam"}</Link>
        </Button>
      )}
    </Card>
  );
}
