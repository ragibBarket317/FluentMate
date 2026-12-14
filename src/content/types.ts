// Shapes of the hand-written course content. The UI and the server both read these.

export type Example = {
  en: string;
  bn: string;
};

export type PatternRow = {
  label: string;
  formula: string;
  example: string;
};

export type Concept = {
  story: string[];
  pattern: PatternRow[];
  examples: Example[];
};

// A new word of a lesson with its Bangla meaning.
export type VocabularyItem = {
  word: string;
  bn: string;
};

export type ChoiceQuestion = {
  type: "choice";
  prompt: string;
  options: string[];
  answerIndex: number;
  explain: string;
};

export type BuildQuestion = {
  type: "build";
  bangla: string;
  answers: string[];
  explain: string;
};

export type ListenQuestion = {
  type: "listen";
  audioText: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explain: string;
};

export type SpeakQuestion = {
  type: "speak";
  sentence: string;
  bangla: string;
};

export type Question = ChoiceQuestion | BuildQuestion | ListenQuestion | SpeakQuestion;

export type LessonKind = "lesson" | "boss";

export type ContentLesson = {
  slug: string;
  kind: LessonKind;
  title: string;
  banglaTitle: string;
  concept: Concept | null;
  vocabulary?: VocabularyItem[];
  questions: Question[];
};

export type ContentModule = {
  slug: string;
  title: string;
  banglaTitle: string;
  goal: string;
  lessons: ContentLesson[];
};

export type ContentLevel = {
  number: number;
  slug: string;
  title: string;
  banglaTitle: string;
  cefr: string;
  modules: ContentModule[];
};
