import type {
  BuildQuestion,
  ChoiceQuestion,
  ListenQuestion,
  SpeakQuestion,
  VocabularyItem,
} from "./types";

// Small helpers so the content files stay short and easy to read.

export function choice(
  prompt: string,
  options: string[],
  answerIndex: number,
  explain: string,
): ChoiceQuestion {
  return { type: "choice", prompt, options, answerIndex, explain };
}

export function build(bangla: string, answers: string[], explain: string): BuildQuestion {
  return { type: "build", bangla, answers, explain };
}

export function listen(
  audioText: string,
  prompt: string,
  options: string[],
  answerIndex: number,
  explain: string,
): ListenQuestion {
  return { type: "listen", audioText, prompt, options, answerIndex, explain };
}

export function vocab(word: string, bn: string): VocabularyItem {
  return { word, bn };
}

export function speak(sentence: string, bangla: string): SpeakQuestion {
  return { type: "speak", sentence, bangla };
}
