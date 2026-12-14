"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveEmailSettings, sendTestEmailRequest } from "@/features/settings/api";
import { useActionStatus } from "@/features/settings/hooks/use-action-status";
import type { EmailSettings } from "@/features/settings/types";
import { Field } from "./field";
import { SecretField } from "./secret-field";
import { StatusMessage } from "./status-message";

type EmailFormProps = {
  email: EmailSettings;
};

export function EmailForm({ email }: EmailFormProps) {
  const [remindersEnabled, setRemindersEnabled] = useState(email.remindersEnabled);
  const [emailFrom, setEmailFrom] = useState(email.emailFrom);
  const [resendApiKey, setResendApiKey] = useState("");
  const [removeKey, setRemoveKey] = useState(false);
  const [keyHint, setKeyHint] = useState(email.resendKeyHint);
  const { isRunning, status, run } = useActionStatus();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await run(() => saveEmailSettings({ remindersEnabled, emailFrom, resendApiKey, removeKey }), () => "Email settings saved");
    if (saved) {
      setKeyHint(saved.settings.email.resendKeyHint);
      setResendApiKey("");
      setRemoveKey(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="flex items-center gap-3 font-medium">
        <input type="checkbox" checked={remindersEnabled} onChange={(event) => setRemindersEnabled(event.target.checked)} className="size-5 accent-primary" />
        Send me reminder emails
      </label>
      <p className="bangla text-xs text-muted-foreground">
        রিমাইন্ডার যায় দিনে একবার, বাংলাদেশ সময় রাত ৯টার দিকে (Vercel-এর ফ্রি cron দিনে একবারই চলে)। গোল পূরণ হয়ে গেলে কোনো মেইল যাবে না।
      </p>
      <SecretField
        id="resend-key"
        label="Resend API key"
        savedHint={keyHint}
        value={resendApiKey}
        onChange={setResendApiKey}
        removeKey={removeKey}
        onRemoveKeyChange={setRemoveKey}
      />
      <Field id="email-from" label="Sender" hint="onboarding@resend.dev works only for the email address of your own Resend account. Verify a domain in Resend to send to others.">
        <Input id="email-from" value={emailFrom} onChange={(event) => setEmailFrom(event.target.value)} />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isRunning}>
          {isRunning ? "Saving" : "Save email settings"}
        </Button>
        <Button type="button" variant="secondary" disabled={isRunning} onClick={() => void run(sendTestEmailRequest, (result) => result.message)}>
          Send test email
        </Button>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
