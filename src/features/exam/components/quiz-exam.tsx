"use client";

import { EndMessage } from "@/features/lesson/components/lesson-player/end-message";
import { PlayerHeader } from "@/features/lesson/components/lesson-player/player-header";
import { QuestionStep } from "@/features/lesson/components/lesson-player/question-step";
import { usePracticePlayer } from "@/features/practice/hooks/use-practice-player";
import { finishExamRequest } from "../api";
import type { ExamFinish, ExamStart } from "../types";
import { ExamResultView } from "./exam-result-view";

type QuizExamProps = {
  start: ExamStart;
  levelTitle: string;
  onRetry: () => void;
};

// The fallback exam: random questions from the whole level, graded by the server.
export function QuizExam({ start, levelTitle, onRetry }: QuizExamProps) {
  const player = usePracticePlayer<ExamFinish>(start.questions, (answers, durationSeconds) =>
    finishExamRequest(start.examId, answers, durationSeconds),
  );
  const total = start.questions.length;
  const done = player.questionIndex + (player.isChecked ? 1 : 0);

  if (player.phase === "result" && player.result) {
    return <ExamResultView finish={player.result} onRetry={onRetry} />;
  }
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PlayerHeader title={`Level ${start.levelNumber} exam`} moduleTitle={`${levelTitle} · quiz version`} done={done} total={total} hearts={null} />
      {start.notice && <p className="bangla rounded-lg bg-warning/15 p-3 text-sm text-warning">{start.notice}</p>}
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
      {player.phase === "error" && (
        <EndMessage
          emoji="🛰️"
          message={`এক্সামের রেজাল্ট সেভ হয়নি: ${player.errorMessage ?? ""}`}
          actionLabel="Save again"
          onAction={player.retrySubmit}
        />
      )}
    </div>
  );
}
