import type { Question } from "@/content/types";
import { Button } from "@/components/ui/button";
import { QuestionView } from "@/features/lesson/components/questions/question-view";
import type { Answer } from "@/features/lesson/lib/grade";
import { FeedbackPanel } from "./feedback-panel";

type QuestionStepProps = {
  question: Question;
  questionIndex: number;
  answer: Answer | undefined;
  isChecked: boolean;
  isCorrect: boolean;
  feedbackLine: string;
  onAnswer: (answer: Answer) => void;
  onCheck: () => void;
  onContinue: () => void;
};

export function QuestionStep({ question, questionIndex, answer, isChecked, isCorrect, feedbackLine, onAnswer, onCheck, onContinue }: QuestionStepProps) {
  const hasAnswer = answer !== undefined && answer !== "";
  return (
    <div className="space-y-8">
      <QuestionView key={questionIndex} question={question} answer={answer} isChecked={isChecked} onAnswer={onAnswer} />
      {isChecked ? (
        <FeedbackPanel question={question} feedbackLine={feedbackLine} isCorrect={isCorrect} onContinue={onContinue} />
      ) : (
        <Button size="lg" className="w-full" disabled={!hasAnswer} onClick={onCheck}>
          Check
        </Button>
      )}
    </div>
  );
}
