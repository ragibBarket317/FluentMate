import { cn } from "@/lib/cn";
import type { ExamTurn } from "../types";

type ExamTranscriptProps = {
  turns: ExamTurn[];
};

export function ExamTranscript({ turns }: ExamTranscriptProps) {
  return (
    <ul className="space-y-3" aria-label="Conversation">
      {turns.map((turn, index) => (
        <li
          key={`${turn.role}-${index}`}
          className={cn(
            "max-w-[85%] rounded-lg p-3",
            turn.role === "examiner" ? "bg-card text-card-foreground" : "ml-auto bg-primary/20",
          )}
        >
          <p className="mb-1 text-xs uppercase tracking-wider text-accent">{turn.role === "examiner" ? "Examiner" : "You"}</p>
          <p>{turn.text}</p>
        </li>
      ))}
    </ul>
  );
}
