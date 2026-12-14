"use client";

import { useState } from "react";

type Status = {
  kind: "success" | "error";
  text: string;
};

// Runs one async action (save, test) and keeps a short message to show under the form.
export function useActionStatus() {
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);

  async function run<TResult>(action: () => Promise<TResult>, successText: (result: TResult) => string) {
    setIsRunning(true);
    setStatus(null);
    try {
      const result = await action();
      setStatus({ kind: "success", text: successText(result) });
      return result;
    } catch (error) {
      setStatus({ kind: "error", text: error instanceof Error ? error.message : "Something went wrong." });
      return null;
    } finally {
      setIsRunning(false);
    }
  }

  return { isRunning, status, run };
}
