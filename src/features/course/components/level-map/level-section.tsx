import { Lock } from "lucide-react";
import { LevelExamCard } from "@/features/exam/components/level-exam-card";
import type { LevelMapLevel } from "@/features/course/types";
import { ModuleCard } from "./module-card";

type LevelSectionProps = {
  level: LevelMapLevel;
};

function LevelBadge({ level }: LevelSectionProps) {
  if (level.status === "coming") {
    return <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">Coming soon</span>;
  }
  if (level.status === "passed") {
    return <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs text-success">Completed</span>;
  }
  if (level.status === "locked") {
    return <Lock className="size-4 text-muted-foreground" aria-label="Locked" />;
  }
  return null;
}

export function LevelSection({ level }: LevelSectionProps) {
  const isClosed = level.status === "coming" || level.status === "locked";
  return (
    <section aria-labelledby={`level-${level.number}`} className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id={`level-${level.number}`} className="font-display text-2xl tracking-wide">
          Level {level.number}: {level.title}
        </h2>
        <span className="rounded-full border border-accent/60 px-2 py-0.5 text-xs text-accent">{level.cefr}</span>
        <LevelBadge level={level} />
      </div>
      <p className="bangla text-sm text-muted-foreground">{level.banglaTitle}</p>
      {!isClosed && (
        <div className="grid items-start gap-4 md:grid-cols-2">
          {level.modules.map((courseModule, index) => (
            <ModuleCard key={courseModule.slug} courseModule={courseModule} moduleNumber={index + 1} />
          ))}
        </div>
      )}
      {!isClosed && level.exam && <LevelExamCard levelNumber={level.number} exam={level.exam} />}
    </section>
  );
}
