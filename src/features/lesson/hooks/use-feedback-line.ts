"use client";

import { useRef, useState } from "react";
import { pickFeedbackLine } from "../lib/feedback-lines";

// Picks a new feedback line each time an answer is checked. The line is chosen here, in an event,
// not while rendering, so it stays the same until the next answer.
export function useFeedbackLine() {
  const [feedbackLine, setFeedbackLine] = useState("");
  const lastResultRef = useRef<boolean | null>(null);
  const runLengthRef = useRef(0);
  const lastLineRef = useRef<string | null>(null);

  function chooseFeedbackLine(isCorrect: boolean) {
    runLengthRef.current = lastResultRef.current === isCorrect ? runLengthRef.current + 1 : 1;
    lastResultRef.current = isCorrect;
    const line = pickFeedbackLine(isCorrect, runLengthRef.current, lastLineRef.current);
    lastLineRef.current = line;
    setFeedbackLine(line);
  }

  function resetFeedbackRun() {
    lastResultRef.current = null;
    runLengthRef.current = 0;
  }

  return { feedbackLine, chooseFeedbackLine, resetFeedbackRun };
}
