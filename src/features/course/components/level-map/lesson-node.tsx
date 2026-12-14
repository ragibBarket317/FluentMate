import Link from "next/link";
import { Check, Crown, Lock, Play } from "lucide-react";
import type { LevelMapLesson } from "@/features/course/types";
import { cn } from "@/lib/cn";

type LessonNodeProps = {
  lesson: LevelMapLesson;
};

function NodeIcon({ lesson }: LessonNodeProps) {
  if (lesson.status === "locked") {
    return <Lock className="size-4" aria-hidden />;
  }
  if (lesson.status === "passed") {
    return <Check className="size-4" aria-hidden />;
  }
  return lesson.kind === "boss" ? <Crown className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />;
}

export function LessonNode({ lesson }: LessonNodeProps) {
  const content = (
    <>
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full border-2",
          lesson.status === "locked" && "border-border text-muted-foreground",
          lesson.status === "open" && "border-primary bg-primary text-primary-foreground neon-glow",
          lesson.status === "passed" && "border-success bg-success/15 text-success",
        )}
      >
        <NodeIcon lesson={lesson} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{lesson.title}</span>
        <span className="bangla block truncate text-xs text-muted-foreground">{lesson.banglaTitle}</span>
      </span>
      {lesson.bestScore !== null && <span className="text-xs text-muted-foreground">{lesson.bestScore}%</span>}
    </>
  );

  const rowClasses = "flex items-center gap-3 rounded-lg p-2";
  if (lesson.status === "locked") {
    return (
      <div className={cn(rowClasses, "opacity-60")} aria-label={`${lesson.title} (locked)`}>
        {content}
      </div>
    );
  }
  return (
    <Link
      href={`/learn/${lesson.slug}`}
      className={cn(rowClasses, "outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring")}
    >
      {content}
    </Link>
  );
}
