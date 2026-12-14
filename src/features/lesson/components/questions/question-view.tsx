import type { Question } from "@/content/types";
import type { Answer } from "@/features/lesson/lib/grade";
import { BuildQuestion } from "./build-question";
import { ChoiceQuestion } from "./choice-question";
import { ListenQuestion } from "./listen-question";
import { SpeakQuestion } from "./speak-question";

type QuestionViewProps = {
  question: Question;
  answer: Answer | undefined;
  isChecked: boolean;
  onAnswer: (answer: Answer) => void;
};

export function QuestionView({ question, ...props }: QuestionViewProps) {
  switch (question.type) {
    case "choice":
      return <ChoiceQuestion question={question} {...props} />;
    case "build":
      return <BuildQuestion question={question} {...props} />;
    case "listen":
      return <ListenQuestion question={question} {...props} />;
    case "speak":
      return <SpeakQuestion question={question} {...props} />;
  }
}
