import type { Question } from "@/content/types";

type CorrectAnswerProps = {
  question: Question;
};

export function CorrectAnswer({ question }: CorrectAnswerProps) {
  switch (question.type) {
    case "choice":
    case "listen":
      return <p>Answer: {question.options[question.answerIndex]}</p>;
    case "build":
      return <p>Answer: {question.answers[0]}</p>;
    case "speak":
      return <p>Say: {question.sentence}</p>;
  }
}
