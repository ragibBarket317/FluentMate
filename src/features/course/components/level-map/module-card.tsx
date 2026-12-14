import { Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { LevelMapModule } from "@/features/course/types";
import { cn } from "@/lib/cn";
import { LessonNode } from "./lesson-node";

type ModuleCardProps = {
  courseModule: LevelMapModule;
  moduleNumber: number;
};

export function ModuleCard({ courseModule, moduleNumber }: ModuleCardProps) {
  const isLocked = courseModule.status === "locked";
  return (
    <Card className={cn("space-y-3 p-4", courseModule.status === "open" && "border-primary/60")}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Module {moduleNumber}</p>
          <h3 className="font-display text-xl tracking-wide">{courseModule.title}</h3>
          <p className="bangla text-sm text-muted-foreground">{courseModule.banglaTitle}</p>
        </div>
        {isLocked && <Lock className="size-5 text-muted-foreground" aria-label="Locked" />}
      </div>
      {isLocked ? (
        <p className="bangla text-sm text-muted-foreground">আগের মডিউলের বসকে হারাও, তারপর এই দরজা খুলবে 🔐</p>
      ) : (
        <div className="space-y-1">
          <p className="bangla text-sm">🎯 {courseModule.goal}</p>
          {courseModule.lessons.map((lesson) => (
            <LessonNode key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      )}
    </Card>
  );
}
