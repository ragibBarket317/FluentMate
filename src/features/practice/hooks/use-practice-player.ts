"use client";

import { useEffect, useRef, useState } from "react";
import { useFeedbackLine } from "@/features/lesson/hooks/use-feedback-line";
import { isAnswerCorrect, type Answer } from "@/features/lesson/lib/grade";
import type { Question } from "@/content/types";

export type PracticePhase = "question" | "submitting" | "result" | "error";

type SubmitAnswers<TResult> = (answers: Answer[], durationSeconds: number) => Promise<TResult>;

// Plays a list of questions and sends the answers at the end. Used by extra practice and by the quiz version of the level exam.
export function usePracticePlayer<TResult>(questions: Question[], submitAnswers: SubmitAnswers<TResult>) {
  const [phase, setPhase] = useState<PracticePhase>("question");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [draftAnswer, setDraftAnswer] = useState<Answer | undefined>(undefined);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [result, setResult] = useState<TResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { feedbackLine, chooseFeedbackLine } = useFeedbackLine();
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const question = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;
  const isCorrect = isChecked && isAnswerCorrect(question, draftAnswer);

  function checkAnswer() {
    if (draftAnswer === undefined) {
      return;
    }
    setIsChecked(true);
    setAnswers([...answers, draftAnswer]);
    chooseFeedbackLine(isAnswerCorrect(question, draftAnswer));
  }

  async function submit(finalAnswers: Answer[]) {
    setPhase("submitting");
    const durationSeconds = startedAtRef.current === null ? 0 : (Date.now() - startedAtRef.current) / 1000;
    try {
      setResult(await submitAnswers(finalAnswers, durationSeconds));
      setPhase("result");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not save your practice.");
      setPhase("error");
    }
  }

  function goNext() {
    if (isLastQuestion) {
      void submit(answers);
      return;
    }
    setQuestionIndex(questionIndex + 1);
    setDraftAnswer(undefined);
    setIsChecked(false);
  }

  return {
    phase,
    question,
    questionIndex,
    draftAnswer,
    isChecked,
    isCorrect,
    feedbackLine,
    result,
    errorMessage,
    setDraftAnswer,
    checkAnswer,
    goNext,
    retrySubmit: () => void submit(answers),
  };
}
