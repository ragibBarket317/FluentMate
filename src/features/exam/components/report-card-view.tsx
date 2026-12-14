import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { ReportCard } from "../types";
import { MistakeList } from "./mistake-list";
import { ScoreBar } from "./score-bar";

type ReportCardViewProps = {
  card: ReportCard;
};

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// Looks like a school report card: grade, subject marks, teacher's remark.
export function ReportCardView({ card }: ReportCardViewProps) {
  const { report } = card;
  return (
    <Card className="space-y-5 border-2 border-primary/40">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">FluentMate report card</p>
          <h2 className="font-display text-2xl tracking-wide">
            Level {card.levelNumber}: {card.levelTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {card.cefr} · {card.mode === "conversation" ? "Speaking exam" : "Quiz exam"} · {formatDate(card.finishedAt)}
          </p>
        </div>
        <div className="text-center">
          <p className={cn("font-display text-5xl", card.passed ? "text-success" : "text-destructive")}>{card.gradeLetter}</p>
          <p className="text-sm font-semibold">{card.score}%</p>
          <p className={cn("text-xs font-bold uppercase", card.passed ? "text-success" : "text-destructive")}>
            {card.passed ? "Passed" : `Not yet (pass mark ${card.passScore}%)`}
          </p>
        </div>
      </div>
      {report && (
        <div className="grid gap-3 sm:grid-cols-2">
          <ScoreBar label="Grammar" value={report.scores.grammar} />
          <ScoreBar label="Vocabulary" value={report.scores.vocabulary} />
          <ScoreBar label="Fluency" value={report.scores.fluency} />
          <ScoreBar label="Topic coverage" value={report.scores.topicCoverage} />
        </div>
      )}
      {card.mode === "quiz" && card.totalCount !== null && (
        <p className="text-sm text-muted-foreground">
          {card.correctCount} / {card.totalCount} questions correct
        </p>
      )}
      {report && (
        <div className="space-y-2">
          <h3 className="font-semibold text-primary">Teacher&apos;s remark</h3>
          <p className="bangla leading-relaxed">{report.comment}</p>
        </div>
      )}
      {report && report.mistakes.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold text-primary">Mistakes to fix</h3>
          <MistakeList mistakes={report.mistakes} />
        </div>
      )}
    </Card>
  );
}
