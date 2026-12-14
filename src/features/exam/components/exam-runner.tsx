"use client";

import { useState } from "react";
import { startExamRequest } from "../api";
import type { ExamIntroInfo, ExamStart } from "../types";
import { ConversationExam } from "./conversation-exam";
import { ExamIntro } from "./exam-intro";
import { QuizExam } from "./quiz-exam";

type ExamRunnerProps = {
  intro: ExamIntroInfo;
};

export function ExamRunner({ intro }: ExamRunnerProps) {
  const [start, setStart] = useState<ExamStart | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleStart() {
    setIsStarting(true);
    setErrorMessage(null);
    try {
      setStart(await startExamRequest(intro.levelNumber));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not start the exam. Please try again.");
    } finally {
      setIsStarting(false);
    }
  }

  if (!start) {
    return <ExamIntro intro={intro} isStarting={isStarting} errorMessage={errorMessage} onStart={() => void handleStart()} />;
  }
  if (start.mode === "conversation") {
    return <ConversationExam key={start.examId} start={start} levelTitle={intro.levelTitle} onRetry={() => setStart(null)} />;
  }
  return <QuizExam key={start.examId} start={start} levelTitle={intro.levelTitle} onRetry={() => setStart(null)} />;
}
