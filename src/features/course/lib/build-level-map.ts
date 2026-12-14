import { course } from "@/content/course";
import type { ContentLesson, ContentLevel, ContentModule } from "@/content/types";
import { getExamSlug } from "@/features/exam/lib/exam-rules";
import type {
  LessonStatus,
  LevelMap,
  LevelMapExam,
  LevelMapLesson,
  LevelMapModule,
  LevelStatus,
  NextLesson,
  ProgressMap,
} from "../types";
import { findLesson, getOrderedLessons } from "./course-order";
import { getNextLessonSlug, getUnlockedSlugs } from "./unlock";

// A group (module or level) is passed when all its lessons are passed,
// open when its first lesson is open, and locked otherwise.
function getGroupStatus(lessons: LevelMapLesson[]): LessonStatus {
  if (lessons.every((lesson) => lesson.status === "passed")) {
    return "passed";
  }
  return lessons[0].status === "locked" ? "locked" : "open";
}

function toMapLesson(lesson: ContentLesson, progress: ProgressMap, unlocked: Set<string>): LevelMapLesson {
  const record = progress[lesson.slug];
  let status: LessonStatus = "locked";
  if (record?.passed) {
    status = "passed";
  } else if (unlocked.has(lesson.slug)) {
    status = "open";
  }
  return {
    slug: lesson.slug,
    kind: lesson.kind,
    title: lesson.title,
    banglaTitle: lesson.banglaTitle,
    status,
    bestScore: record ? record.bestScore : null,
  };
}

function toMapModule(courseModule: ContentModule, progress: ProgressMap, unlocked: Set<string>): LevelMapModule {
  const lessons = courseModule.lessons.map((lesson) => toMapLesson(lesson, progress, unlocked));
  return {
    slug: courseModule.slug,
    title: courseModule.title,
    banglaTitle: courseModule.banglaTitle,
    goal: courseModule.goal,
    status: getGroupStatus(lessons),
    lessons,
  };
}

function toNextLesson(lessonSlug: string | null): NextLesson | null {
  const location = lessonSlug ? findLesson(lessonSlug) : null;
  if (!location) {
    return null;
  }
  return {
    slug: location.lesson.slug,
    title: location.lesson.title,
    banglaTitle: location.lesson.banglaTitle,
    moduleTitle: location.courseModule.title,
  };
}

// The exam opens when every lesson of the level is passed.
function toMapExam(level: ContentLevel, lessons: LevelMapLesson[], progress: ProgressMap): LevelMapExam | null {
  if (lessons.length === 0) {
    return null;
  }
  const record = progress[getExamSlug(level.number)];
  const allLessonsPassed = lessons.every((lesson) => lesson.status === "passed");
  let status: LessonStatus = "locked";
  if (record?.passed) {
    status = "passed";
  } else if (allLessonsPassed) {
    status = "open";
  }
  return { status, bestScore: record ? record.bestScore : null };
}

export function buildLevelMap(progress: ProgressMap): LevelMap {
  const passedSlugs = new Set(Object.keys(progress).filter((slug) => progress[slug].passed));
  const unlocked = getUnlockedSlugs(passedSlugs);

  const levels = course.map((level) => {
    const modules = level.modules.map((courseModule) => toMapModule(courseModule, progress, unlocked));
    const allLessons = modules.flatMap((courseModule) => courseModule.lessons);
    const exam = toMapExam(level, allLessons, progress);
    let status: LevelStatus = allLessons.length === 0 ? "coming" : getGroupStatus(allLessons);
    // A level is completed only after its exam is passed.
    if (status === "passed" && exam?.status !== "passed") {
      status = "open";
    }
    return { number: level.number, title: level.title, banglaTitle: level.banglaTitle, cefr: level.cefr, status, modules, exam };
  });

  const nextLessonSlug = getNextLessonSlug(passedSlugs);
  const isNextLessonOpen = nextLessonSlug !== null && unlocked.has(nextLessonSlug);
  const pendingExamLevel = levels.find((level) => level.exam?.status === "open")?.number ?? null;

  return {
    levels,
    nextLesson: toNextLesson(isNextLessonOpen ? nextLessonSlug : null),
    pendingExamLevel,
    // Exams are saved as passed slugs too, so count real lessons only.
    passedCount: getOrderedLessons().filter(({ lesson }) => passedSlugs.has(lesson.slug)).length,
    totalCount: getOrderedLessons().length,
  };
}
