"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { ZodType } from "zod";

// Shared submit logic for the login and signup forms.
export function useAuthSubmit<TInput>(schema: ZodType<TInput>, send: (input: TInput) => Promise<unknown>) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const formValues = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = schema.safeParse(formValues);
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? "Please check your input.");
      return;
    }

    setIsSubmitting(true);
    try {
      await send(parsed.data);
      router.replace("/");
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
      setIsSubmitting(false);
    }
  }

  return { isSubmitting, errorMessage, handleSubmit };
}
