import { compareSpokenWords } from "@/features/lesson/lib/speak-score";
import { cn } from "@/lib/cn";

type WordMatchesProps = {
  sentence: string;
  transcript: string;
};

export function WordMatches({ sentence, transcript }: WordMatchesProps) {
  const matches = compareSpokenWords(sentence, transcript);
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">We heard: “{transcript || "nothing"}”</p>
      <p className="flex flex-wrap gap-2" aria-label="Word check">
        {matches.map((match, index) => (
          <span
            key={`${match.word}-${index}`}
            className={cn(
              "rounded-md px-2 py-1 text-sm font-semibold",
              match.matched ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
            )}
          >
            {match.word}
          </span>
        ))}
      </p>
    </div>
  );
}
