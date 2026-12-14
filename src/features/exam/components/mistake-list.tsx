import type { ExamMistake } from "../types";

type MistakeListProps = {
  mistakes: ExamMistake[];
};

export function MistakeList({ mistakes }: MistakeListProps) {
  return (
    <ul className="space-y-3">
      {mistakes.map((mistake) => (
        <li key={`${mistake.said}-${mistake.better}`} className="space-y-1 rounded-lg bg-muted p-3 text-sm">
          <p className="text-destructive line-through">{mistake.said}</p>
          <p className="font-semibold text-success">{mistake.better}</p>
          <p className="bangla text-muted-foreground">{mistake.why}</p>
        </li>
      ))}
    </ul>
  );
}
