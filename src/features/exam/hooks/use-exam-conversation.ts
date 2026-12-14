"use client";

import { useEffect, useRef, useState } from "react";
import { finishExamRequest, submitExamTurnRequest } from "../api";
import type { ExamFinish, ExamStart, ExamTurn } from "../types";

export type ConversationPhase = "talking" | "sending" | "scoring" | "done";

export function useExamConversation(start: ExamStart) {
  const [turns, setTurns] = useState<ExamTurn[]>([{ role: "examiner", text: start.firstMessage ?? "" }]);
  const [draft, setDraft] = useState("");
  const [phase, setPhase] = useState<ConversationPhase>("talking");
  const [finish, setFinish] = useState<ExamFinish | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // The exam clock and the "time to answer" clock both start when the page opens or a new examiner message appears.
  const examStartedAtRef = useRef<number | null>(null);
  const messageShownAtRef = useRef<number | null>(null);
  useEffect(() => {
    examStartedAtRef.current = Date.now();
    messageShownAtRef.current = Date.now();
  }, []);

  const answerCount = turns.filter((turn) => turn.role === "learner").length;

  function secondsSince(startedAt: number | null): number {
    return startedAt === null ? 0 : (Date.now() - startedAt) / 1000;
  }

  async function scoreExam() {
    setPhase("scoring");
    setErrorMessage(null);
    try {
      setFinish(await finishExamRequest(start.examId, [], secondsSince(examStartedAtRef.current)));
      setPhase("done");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not score the exam. Please try again.");
      setPhase("talking");
    }
  }

  async function sendAnswer() {
    const text = draft.trim();
    if (text === "") {
      return;
    }
    setPhase("sending");
    setErrorMessage(null);
    const answerSeconds = secondsSince(messageShownAtRef.current);
    try {
      const reply = await submitExamTurnRequest(start.examId, text, answerSeconds);
      const learnerTurn: ExamTurn = { role: "learner", text, answerSeconds };
      setTurns((current) => [...current, learnerTurn, ...(reply.examinerText ? [{ role: "examiner" as const, text: reply.examinerText }] : [])]);
      setDraft("");
      messageShownAtRef.current = Date.now();
      if (reply.examinerText === null) {
        await scoreExam();
        return;
      }
      setPhase("talking");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not send your answer. Please try again.");
      setPhase("talking");
    }
  }

  function addHeardText(heard: string) {
    setDraft((current) => (current === "" ? heard : `${current} ${heard}`));
  }

  return {
    turns,
    draft,
    phase,
    finish,
    errorMessage,
    answerCount,
    // The last answer was sent but the score is not saved yet.
    needsScoreRetry: phase === "talking" && errorMessage !== null && answerCount > 0 && turns[turns.length - 1].role === "learner",
    setDraft,
    addHeardText,
    sendAnswer: () => void sendAnswer(),
    retryScore: () => void scoreExam(),
  };
}
