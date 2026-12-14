import Link from "next/link";
import { Heart, X } from "lucide-react";
import { ProgressBar } from "@/components/ui/progress-bar";
import { BOSS_HEARTS } from "@/features/lesson/hooks/use-lesson-player";

type PlayerHeaderProps = {
  title: string;
  moduleTitle: string;
  done: number;
  total: number;
  hearts: number | null;
};

export function PlayerHeader({ title, moduleTitle, done, total, hearts }: PlayerHeaderProps) {
  return (
    <header className="space-y-3">
      <div className="flex items-center gap-3">
        <Link href="/learn" aria-label="Exit lesson" className="rounded-lg p-1 text-muted-foreground hover:text-foreground">
          <X className="size-6" aria-hidden />
        </Link>
        <ProgressBar value={done} max={total} label="Lesson progress" className="flex-1" />
        {hearts !== null && (
          <span className="flex items-center gap-1 font-bold text-destructive" aria-label={`${hearts} of ${BOSS_HEARTS} hearts left`}>
            <Heart className="size-5 fill-current" aria-hidden />
            {hearts}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-accent">{moduleTitle}</p>
        <h1 className="font-display text-2xl tracking-wide">{title}</h1>
      </div>
    </header>
  );
}
