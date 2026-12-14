import type { ContentLesson } from "@/content/types";
import { getQuestionHeadline } from "./question-headline";

type PromptInput = {
  lesson: ContentLesson;
  cefr: string;
  count: number;
  earlierHeadlines: string[];
};

const JSON_SHAPES = `Reply with JSON only: {"questions":[...]}. Each question has one of these shapes:
{"type":"choice","prompt":"...","options":["...","...","..."],"answerIndex":0,"explain":"..."}
{"type":"build","bangla":"a Bangla sentence","answers":["English answer","another correct English answer"],"explain":"..."}
{"type":"listen","audioText":"an English sentence read aloud","prompt":"a question about it","options":["...","...","..."],"answerIndex":0,"explain":"..."}
{"type":"speak","sentence":"an English sentence","bangla":"its Bangla meaning"}`;

function describeTopic(lesson: ContentLesson): string {
  const lines = [`Lesson: ${lesson.title} (${lesson.banglaTitle})`];
  if (lesson.concept) {
    for (const row of lesson.concept.pattern) {
      lines.push(`Rule: ${row.formula}, for example "${row.example}"`);
    }
    for (const example of lesson.concept.examples) {
      lines.push(`Example: ${example.en}`);
    }
  } else {
    const sample = lesson.questions.slice(0, 4).map(getQuestionHeadline);
    lines.push(`Sample questions from this lesson: ${sample.join(" | ")}`);
  }
  return lines.join("\n");
}

export function buildPracticePrompt({ lesson, cefr, count, earlierHeadlines }: PromptInput) {
  const system = [
    `You write short English practice questions for a Bangla-speaking learner at CEFR level ${cefr}.`,
    "Use simple everyday words. Stay on the lesson topic only.",
    "Write each explain in short, friendly Bangla (one sentence). Write Bangla prompts in Bangla script.",
    "For build questions, list every natural correct English answer, with and without contractions.",
    "For choice and listen questions, use 3 options and exactly one correct answer.",
    JSON_SHAPES,
  ].join("\n");

  const earlier = earlierHeadlines.length > 0 ? `\nDo not repeat these questions:\n${earlierHeadlines.join("\n")}` : "";
  // The learner needs to speak more than anything else, so half of the set (rounded up) is speaking.
  const speakCount = Math.ceil(count / 2);
  const otherCount = count - speakCount;
  const mix = `Write exactly ${speakCount} speak questions (short sentences of 4 to 10 words that the learner says aloud)` + (otherCount > 0 ? ` and ${otherCount} other questions (choice, build or listen).` : ".");
  const user = `${describeTopic(lesson)}\n\nWrite ${count} new questions on this topic. ${mix}${earlier}`;
  return { system, user };
}
