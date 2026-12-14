import type { BuildQuestion as BuildQuestionData } from "@/content/types";
import { Label } from "@/components/ui/label";
import type { QuestionProps } from "./question-props";

export function BuildQuestion({ question, answer, isChecked, onAnswer }: QuestionProps<BuildQuestionData>) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Translate into English</p>
        <h2 className="bangla text-2xl font-semibold">{question.bangla}</h2>
      </div>
      <div className="space-y-2">
        <Label htmlFor="build-answer">Your sentence</Label>
        <textarea
          id="build-answer"
          rows={3}
          autoComplete="off"
          spellCheck={false}
          disabled={isChecked}
          value={typeof answer === "string" ? answer : ""}
          onChange={(event) => onAnswer(event.target.value)}
          className="w-full rounded-lg border border-border bg-input p-3 text-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
    </div>
  );
}
