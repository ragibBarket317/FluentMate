import "server-only";
import type { PracticeSetDocument } from "@/server/models/practice-set.model";
import type { PracticeSetView } from "@/features/practice/types";

export function toPracticeSetView(practiceSet: PracticeSetDocument, lessonTitle: string): PracticeSetView {
  return {
    id: practiceSet._id.toString(),
    lessonSlug: practiceSet.lessonSlug,
    lessonTitle,
    questions: practiceSet.questions,
  };
}
