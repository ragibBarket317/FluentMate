"use client";

import { EndMessage } from "@/features/lesson/components/lesson-player/end-message";
import { PlayerHeader } from "@/features/lesson/components/lesson-player/player-header";
import { QuestionStep } from "@/features/lesson/components/lesson-player/question-step";
import { completePracticeRequest } from "../api";
import { usePracticePlayer } from "../hooks/use-practice-player";
import type { PracticeSetView } from "../types";
import { PracticeResultScreen } from "./practice-result-screen";

type PracticePlayerProps = {
  practiceSet: PracticeSetView;
};

export function PracticePlayer({ practiceSet }: PracticePlayerProps) {
  const player = usePracticePlayer(practiceSet.questions, (answers, durationSeconds) =>
    completePracticeRequest(practiceSet.id, answers, durationSeconds),
  );
  const total = practiceSet.questions.length;
  const done = player.questionIndex + (player.isChecked ? 1 : 0);

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PlayerHeader
        title={practiceSet.lessonTitle}
        moduleTitle="Extra practice"
        done={player.phase === "result" ? total : done}
        total={total}
        hearts={null}
      />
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
      {player.phase === "result" && player.result && (
        <PracticeResultScreen result={player.result} lessonSlug={practiceSet.lessonSlug} />
      )}
      {player.phase === "error" && (
        <EndMessage
          emoji="🛰️"
          message={`প্র্যাকটিস সেভ হয়নি: ${player.errorMessage ?? ""}`}
          actionLabel="Save again"
          onAction={player.retrySubmit}
        />
      )}
    </div>
  );
}
