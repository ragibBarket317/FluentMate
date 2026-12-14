"use client";

import { useEffect, useRef, useState } from "react";
import type { ContentLesson } from "@/content/types";
import { completeLessonRequest } from "../api";
import { isAnswerCorrect, type Answer } from "../lib/grade";
import { useFeedbackLine } from "./use-feedback-line";
import type { LessonResult } from "../types";

export const BOSS_HEARTS = 5;

export type PlayerPhase = "concept" | "question" | "submitting" | "result" | "out-of-hearts" | "error";

function getStartPhase(lesson: ContentLesson): PlayerPhase {
  return lesson.concept ? "concept" : "question";
}

export function useLessonPlayer(lesson: ContentLesson) {
  const [phase, setPhase] = useState<PlayerPhase>(getStartPhase(lesson));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [draftAnswer, setDraftAnswer] = useState<Answer | undefined>(undefined);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [hearts, setHearts] = useState(BOSS_HEARTS);
  const [result, setResult] = useState<LessonResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { feedbackLine, chooseFeedbackLine, resetFeedbackRun } = useFeedbackLine();
  // Practice time counts from when the lesson opened (reading the concept is practice too).
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const question = lesson.questions[questionIndex];
  const isBoss = lesson.kind === "boss";
  const isLastQuestion = questionIndex === lesson.questions.length - 1;
  const isCorrect = isChecked && isAnswerCorrect(question, draftAnswer);

  function checkAnswer() {
    if (draftAnswer === undefined) {
      return;
    }
    const wasCorrect = isAnswerCorrect(question, draftAnswer);
    setIsChecked(true);
    setAnswers([...answers, draftAnswer]);
    chooseFeedbackLine(wasCorrect);
    if (isBoss && !wasCorrect) {
      setHearts(hearts - 1);
    }
  }

  async function submit(finalAnswers: Answer[]) {
    setPhase("submitting");
    const durationSeconds = startedAtRef.current === null ? 0 : (Date.now() - startedAtRef.current) / 1000;
    try {
      setResult(await completeLessonRequest(lesson.slug, finalAnswers, durationSeconds));
      setPhase("result");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not save your result.");
      setPhase("error");
    }
  }

  function goNext() {
    if (isBoss && hearts === 0) {
      setPhase("out-of-hearts");
      return;
    }
    if (isLastQuestion) {
      void submit(answers);
      return;
    }
    setQuestionIndex(questionIndex + 1);
    setDraftAnswer(undefined);
    setIsChecked(false);
  }

  function restart() {
    setPhase(getStartPhase(lesson));
    setQuestionIndex(0);
    setDraftAnswer(undefined);
    setAnswers([]);
    setIsChecked(false);
    setHearts(BOSS_HEARTS);
    resetFeedbackRun();
    setResult(null);
    setErrorMessage(null);
    startedAtRef.current = Date.now();
  }

  return {
    phase,
    question,
    questionIndex,
    draftAnswer,
    isChecked,
    isCorrect,
    feedbackLine,
    isBoss,
    hearts,
    result,
    errorMessage,
    startQuestions: () => setPhase("question"),
    setDraftAnswer,
    checkAnswer,
    goNext,
    retrySubmit: () => void submit(answers),
    restart,
  };
}
