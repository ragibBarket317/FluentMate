import { CheckCircle2, XCircle } from "lucide-react";
import type { Question } from "@/content/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CorrectAnswer } from "./correct-answer";

type FeedbackPanelProps = {
  question: Question;
  feedbackLine: string;
  isCorrect: boolean;
  onContinue: () => void;
};

export function FeedbackPanel({ question, feedbackLine, isCorrect, onContinue }: FeedbackPanelProps) {
  const explain = question.type === "speak" ? null : question.explain;
  return (
    <div
      role="status"
      className={cn(
        "space-y-3 rounded-lg border-2 p-4",
        isCorrect ? "border-success bg-success/10" : "border-destructive bg-destructive/10",
      )}
    >
      <div className={cn("flex items-center gap-2 font-semibold", isCorrect ? "text-success" : "text-destructive")}>
        {isCorrect ? <CheckCircle2 className="size-5" aria-hidden /> : <XCircle className="size-5" aria-hidden />}
        <span className="bangla">{feedbackLine}</span>
      </div>
      {!isCorrect && <CorrectAnswer question={question} />}
      {explain && <p className="bangla text-sm text-muted-foreground">💡 {explain}</p>}
      <Button className="w-full" onClick={onContinue} autoFocus>
        Continue
      </Button>
    </div>
  );
}
