"use client";

import { useLessonPlayer } from "@/features/lesson/hooks/use-lesson-player";
import type { PlayableLesson } from "@/features/lesson/types";
import { ConceptScreen } from "./concept-screen";
import { EndMessage } from "./end-message";
import { PlayerHeader } from "./player-header";
import { QuestionStep } from "./question-step";
import { ResultScreen } from "./result-screen";

type LessonPlayerProps = {
  playable: PlayableLesson;
};

export function LessonPlayer({ playable }: LessonPlayerProps) {
  const { lesson, moduleTitle } = playable;
  const player = useLessonPlayer(lesson);
  const done = player.questionIndex + (player.isChecked ? 1 : 0);

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PlayerHeader
        title={lesson.title}
        moduleTitle={moduleTitle}
        done={player.phase === "result" ? lesson.questions.length : done}
        total={lesson.questions.length}
        hearts={player.isBoss ? player.hearts : null}
      />
      {player.phase === "concept" && lesson.concept && (
        <ConceptScreen concept={lesson.concept} vocabulary={lesson.vocabulary ?? []} lessonSlug={lesson.slug} onStart={player.startQuestions} />
      )}
      {player.phase === "question" && (
        <QuestionStep
          question={player.question}
          questionIndex={player.questionIndex}
          answer={player.draftAnswer}
          isChecked={player.isChecked}
          isCorrect={player.isCorrect}
          feedbackLine={player.feedbackLine}
          onAnswer={player.setDraftAnswer}
          onCheck={player.checkAnswer}
          onContinue={player.goNext}
        />
      )}
      {player.phase === "submitting" && <p className="text-center text-muted-foreground">Saving</p>}
      {player.phase === "result" && player.result && <ResultScreen result={player.result} lessonSlug={lesson.slug} onRetry={player.restart} />}
      {player.phase === "out-of-hearts" && (
        <EndMessage
          emoji="💔"
          message="সব হার্ট শেষ! বস এবার জিতল, কিন্তু রিম্যাচে তুমিই জিতবে।"
          actionLabel="Try again"
          onAction={player.restart}
        />
      )}
      {player.phase === "error" && (
        <EndMessage
          emoji="🛰️"
          message={`রেজাল্ট সেভ হয়নি: ${player.errorMessage ?? ""}`}
          actionLabel="Save again"
          onAction={player.retrySubmit}
        />
      )}
    </div>
  );
}
