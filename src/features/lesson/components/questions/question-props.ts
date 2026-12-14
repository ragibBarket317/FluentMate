import type { Answer } from "@/features/lesson/lib/grade";

export type QuestionProps<TQuestion> = {
  question: TQuestion;
  answer: Answer | undefined;
  isChecked: boolean;
  onAnswer: (answer: Answer) => void;
};
