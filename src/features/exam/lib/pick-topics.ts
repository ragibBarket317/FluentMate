import type { ContentLevel, ContentModule } from "@/content/types";
import type { ExamTopic } from "../types";
import { shuffle } from "./shuffle";

const SAMPLES_PER_TOPIC = 3;

function getExampleSentences(courseModule: ContentModule): string[] {
  return courseModule.lessons.flatMap((lesson) => (lesson.concept ? lesson.concept.examples.map((example) => example.en) : []));
}

// One topic per turn. Modules are shuffled and used in turn, so a short exam still touches many modules.
export function pickExamTopics(level: ContentLevel, turnCount: number): ExamTopic[] {
  const modules = shuffle(level.modules);
  const topics: ExamTopic[] = [];
  for (let turn = 0; turn < turnCount; turn += 1) {
    const courseModule = modules[turn % modules.length];
    topics.push({
      moduleTitle: courseModule.title,
      goal: courseModule.goal,
      sampleSentences: shuffle(getExampleSentences(courseModule)).slice(0, SAMPLES_PER_TOPIC),
    });
  }
  return topics;
}
