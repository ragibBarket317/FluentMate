import type { ListenQuestion as ListenQuestionData } from "@/content/types";
import { ChoiceOptions } from "./choice-options";
import { ListenButtons } from "./listen-buttons";
import type { QuestionProps } from "./question-props";

export function ListenQuestion({ question, answer, isChecked, onAnswer }: QuestionProps<ListenQuestionData>) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Listen, then answer</p>
        <ListenButtons text={question.audioText} />
        <h2 className="text-xl font-semibold">{question.prompt}</h2>
        {isChecked && <p className="text-sm text-muted-foreground">Audio: “{question.audioText}”</p>}
      </div>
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
