import { splitWords } from "./normalize";

export const SPEAK_PASS_SCORE = 60;

export type WordMatch = {
  word: string;
  matched: boolean;
};

// Free pronunciation check: which words of the target sentence did speech recognition hear?
export function compareSpokenWords(sentence: string, transcript: string): WordMatch[] {
  const heardWords = splitWords(transcript);
  return splitWords(sentence).map((word) => {
    const index = heardWords.indexOf(word);
    if (index === -1) {
      return { word, matched: false };
    }
    heardWords.splice(index, 1);
    return { word, matched: true };
  });
}

export function getSpeakScore(sentence: string, transcript: string): number {
  const matches = compareSpokenWords(sentence, transcript);
  if (matches.length === 0) {
    return 0;
  }
  const matchedCount = matches.filter((match) => match.matched).length;
  return Math.round((matchedCount / matches.length) * 100);
}
