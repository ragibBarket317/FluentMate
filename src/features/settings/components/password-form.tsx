"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { changePasswordRequest } from "@/features/settings/api";
import { useActionStatus } from "@/features/settings/hooks/use-action-status";
import { changePasswordSchema } from "@/features/settings/schemas";
import { Field } from "./field";
import { StatusMessage } from "./status-message";

export function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { isRunning, status, run } = useActionStatus();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await run(async () => {
      const parsed = changePasswordSchema.safeParse({ currentPassword, newPassword });
      if (!parsed.success) {
        throw new Error(parsed.error.issues[0]?.message ?? "Please check your input.");
      }
      return changePasswordRequest(parsed.data);
    }, () => "Password changed. Other devices are logged out.");
    if (saved) {
      setCurrentPassword("");
      setNewPassword("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field id="current-password" label="Current password">
        <Input id="current-password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
      </Field>
      <Field id="new-password" label="New password" hint="At least 8 characters.">
        <Input id="new-password" type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isRunning}>
          {isRunning ? "Saving" : "Change password"}
        </Button>
        <Button asChild variant="secondary">
          <a href="/logout">Log out</a>
        </Button>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
