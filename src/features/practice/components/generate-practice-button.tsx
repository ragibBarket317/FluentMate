"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createPracticeSetRequest } from "../api";

type GeneratePracticeButtonProps = {
  lessonSlug: string;
  label?: string;
};

export function GeneratePracticeButton({ lessonSlug, label = "Generate practice" }: GeneratePracticeButtonProps) {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleClick() {
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const setId = await createPracticeSetRequest(lessonSlug);
      router.push(`/practice/${setId}`);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not generate practice. Please try again.");
      setIsGenerating(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button size="lg" variant="secondary" disabled={isGenerating} onClick={() => void handleClick()}>
        {isGenerating ? "Generating" : label}
      </Button>
      {errorMessage && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
