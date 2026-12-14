import type { ChoiceQuestion as ChoiceQuestionData } from "@/content/types";
import { ChoiceOptions } from "./choice-options";
import type { QuestionProps } from "./question-props";

export function ChoiceQuestion({ question, answer, isChecked, onAnswer }: QuestionProps<ChoiceQuestionData>) {
  return (
    <div className="space-y-6">
      <h2 className="bangla text-xl font-semibold">{question.prompt}</h2>
      <ChoiceOptions
        options={question.options}
        selectedIndex={typeof answer === "number" ? answer : undefined}
        correctIndex={question.answerIndex}
        isChecked={isChecked}
        onSelect={onAnswer}
      />
    </div>
  );
}
