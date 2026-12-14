"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useSpeechSettings } from "@/features/settings/hooks/speech-settings-context";
import { speakText } from "@/lib/speech";
import { useExamConversation } from "../hooks/use-exam-conversation";
import { EXAM_TURN_COUNT, LEARNER_ASKS_TURNS } from "../lib/exam-rules";
import type { ExamStart } from "../types";
import { AnswerBox } from "./answer-box";
import { ExamResultView } from "./exam-result-view";
import { ExamTranscript } from "./exam-transcript";

type ConversationExamProps = {
  start: ExamStart;
  levelTitle: string;
  onRetry: () => void;
};

export function ConversationExam({ start, levelTitle, onRetry }: ConversationExamProps) {
  const exam = useExamConversation(start);
  const { rate, voiceName } = useSpeechSettings();
  const lastTurn = exam.turns[exam.turns.length - 1];
  const examinerLine = lastTurn.role === "examiner" ? lastTurn.text : null;

  // The examiner speaks each new message aloud.
  useEffect(() => {
    if (examinerLine) {
      speakText(examinerLine, { rate, voiceName });
    }
  }, [examinerLine, rate, voiceName]);

  if (exam.phase === "done" && exam.finish) {
    return <ExamResultView finish={exam.finish} onRetry={onRetry} />;
  }
  const isBusy = exam.phase === "sending" || exam.phase === "scoring";
  const currentTurn = exam.answerCount + 1;
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-accent">{levelTitle} · speaking exam</p>
        <h1 className="font-display text-2xl tracking-wide">Level {start.levelNumber} exam</h1>
        <ProgressBar value={exam.answerCount} max={EXAM_TURN_COUNT} label="Exam progress" />
        <p className="text-xs text-muted-foreground">
          Answer {Math.min(currentTurn, EXAM_TURN_COUNT)} of {EXAM_TURN_COUNT}
        </p>
      </header>
      <ExamTranscript turns={exam.turns} />
      {LEARNER_ASKS_TURNS.includes(currentTurn) && exam.phase === "talking" && lastTurn.role === "examiner" && (
        <p className="bangla rounded-lg bg-accent/15 p-3 text-sm">এবার তুমি প্রশ্ন করো! এক্সামিনার উত্তর দেবে 🎤</p>
      )}
      {exam.phase === "scoring" && <p className="bangla text-center text-muted-foreground">AI পুরো কথোপকথন দেখে রিপোর্ট কার্ড বানাচ্ছে…</p>}
      {exam.errorMessage && (
        <p role="alert" className="text-sm text-destructive">
          {exam.errorMessage}
        </p>
      )}
      {exam.needsScoreRetry ? (
        <Button size="lg" onClick={exam.retryScore}>
          Score my exam again
        </Button>
      ) : (
        <AnswerBox
          draft={exam.draft}
          isDisabled={isBusy}
          isSending={exam.phase === "sending"}
          onDraftChange={exam.setDraft}
          onHeard={exam.addHeardText}
          onSend={exam.sendAnswer}
        />
      )}
    </div>
  );
}
