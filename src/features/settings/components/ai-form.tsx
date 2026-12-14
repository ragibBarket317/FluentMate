"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveAiSettings, testGroqRequest } from "@/features/settings/api";
import { useActionStatus } from "@/features/settings/hooks/use-action-status";
import { MAX_PRACTICE_BATCH_SIZE, MIN_PRACTICE_BATCH_SIZE } from "@/features/settings/schemas";
import type { AiSettings } from "@/features/settings/types";
import { Field } from "./field";
import { SecretField } from "./secret-field";
import { StatusMessage } from "./status-message";

type AiFormProps = {
  ai: AiSettings;
};

export function AiForm({ ai }: AiFormProps) {
  const [groqModel, setGroqModel] = useState(ai.groqModel);
  const [practiceBatchSize, setPracticeBatchSize] = useState(ai.practiceBatchSize);
  const [groqApiKey, setGroqApiKey] = useState("");
  const [removeKey, setRemoveKey] = useState(false);
  const [keyHint, setKeyHint] = useState(ai.groqKeyHint);
  const [models, setModels] = useState<string[]>([]);
  const { isRunning, status, run } = useActionStatus();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await run(() => saveAiSettings({ groqModel, practiceBatchSize, groqApiKey, removeKey }), () => "AI settings saved");
    if (saved) {
      setKeyHint(saved.settings.ai.groqKeyHint);
      setGroqApiKey("");
      setRemoveKey(false);
    }
  }

  async function handleTest() {
    const result = await run(testGroqRequest, (testResult) => testResult.message);
    setModels(result?.models ?? []);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SecretField
        id="groq-key"
        label="Groq API key"
        savedHint={keyHint}
        value={groqApiKey}
        onChange={setGroqApiKey}
        removeKey={removeKey}
        onRemoveKeyChange={setRemoveKey}
      />
      <p className="text-xs text-muted-foreground">
        Get a free key at{" "}
        <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="text-primary underline">
          console.groq.com/keys
        </a>
        .
      </p>
      <Field id="groq-model" label="Model" hint={models.length > 0 ? `${models.length} models available. Start typing to pick one.` : "Test the connection to load the models your key can use."}>
        <Input id="groq-model" list="groq-models" value={groqModel} onChange={(event) => setGroqModel(event.target.value)} />
        <datalist id="groq-models">
          {models.map((modelId) => (
            <option key={modelId} value={modelId} />
          ))}
        </datalist>
      </Field>
      <Field
        id="practice-batch-size"
        label="Questions per practice set"
        hint={`Extra practice makes this many questions each time you press the button (${MIN_PRACTICE_BATCH_SIZE} to ${MAX_PRACTICE_BATCH_SIZE}).`}
      >
        <Input
          id="practice-batch-size"
          type="number"
          min={MIN_PRACTICE_BATCH_SIZE}
          max={MAX_PRACTICE_BATCH_SIZE}
          value={practiceBatchSize}
          onChange={(event) => setPracticeBatchSize(Number(event.target.value))}
        />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isRunning}>
          {isRunning ? "Saving" : "Save AI settings"}
        </Button>
        <Button type="button" variant="secondary" disabled={isRunning} onClick={() => void handleTest()}>
          Test connection
        </Button>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
