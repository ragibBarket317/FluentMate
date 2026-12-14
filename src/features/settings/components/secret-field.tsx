"use client";

import { Input } from "@/components/ui/input";
import { Field } from "./field";

type SecretFieldProps = {
  id: string;
  label: string;
  savedHint: string | null;
  value: string;
  onChange: (value: string) => void;
  removeKey: boolean;
  onRemoveKeyChange: (removeKey: boolean) => void;
};

// The saved key is never shown. Typing a new one replaces it; leaving it empty keeps it.
export function SecretField({ id, label, savedHint, value, onChange, removeKey, onRemoveKeyChange }: SecretFieldProps) {
  return (
    <Field id={id} label={label} hint={savedHint ? `Saved key: ${savedHint}. Leave empty to keep it.` : "No key saved yet."}>
      <Input
        id={id}
        type="password"
        autoComplete="off"
        placeholder={savedHint ? "Paste a new key to replace it" : "Paste your key"}
        value={value}
        disabled={removeKey}
        onChange={(event) => onChange(event.target.value)}
      />
      {savedHint && (
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" checked={removeKey} onChange={(event) => onRemoveKeyChange(event.target.checked)} className="size-4 accent-destructive" />
          Remove saved key
        </label>
      )}
    </Field>
  );
}
