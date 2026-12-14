import type { Question } from "@/content/types";

// The main text of a question. Used to tell Groq which questions already exist.
export function getQuestionHeadline(question: Question): string {
  switch (question.type) {
    case "choice":
      return question.prompt;
    case "listen":
      return question.audioText;
    case "build":
      return question.bangla;
    case "speak":
      return question.sentence;
  }
}
