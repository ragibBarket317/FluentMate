"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { saveProfile } from "@/features/settings/api";
import { useActionStatus } from "@/features/settings/hooks/use-action-status";
import { DAILY_GOAL_OPTIONS } from "@/features/settings/schemas";
import type { ProfileSettings } from "@/features/settings/types";
import { Field } from "./field";
import { StatusMessage } from "./status-message";

type ProfileFormProps = {
  profile: ProfileSettings;
  timeZones: string[];
};

export function ProfileForm({ profile, timeZones }: ProfileFormProps) {
  const [name, setName] = useState(profile.name);
  const [timezone, setTimezone] = useState(profile.timezone);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(profile.dailyGoalMinutes);
  const { isRunning, status, run } = useActionStatus();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(() => saveProfile({ name, timezone, dailyGoalMinutes }), () => "Profile saved");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field id="profile-name" label="Name">
        <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field id="profile-email" label="Email" hint="Reminder emails go to this address.">
        <Input id="profile-email" value={profile.email} disabled />
      </Field>
      <Field id="profile-timezone" label="Timezone" hint="Your day, streak and quests reset at midnight in this timezone.">
        <NativeSelect id="profile-timezone" value={timezone} onChange={(event) => setTimezone(event.target.value)}>
          {timeZones.map((zone) => (
            <option key={zone}>{zone}</option>
          ))}
        </NativeSelect>
      </Field>
      <Field id="profile-goal" label="Daily goal" hint="Practice time needed each day to keep your streak.">
        <NativeSelect id="profile-goal" value={dailyGoalMinutes} onChange={(event) => setDailyGoalMinutes(Number(event.target.value))}>
          {DAILY_GOAL_OPTIONS.map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} minutes
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Button type="submit" disabled={isRunning}>
        {isRunning ? "Saving" : "Save profile"}
      </Button>
      <StatusMessage status={status} />
    </form>
  );
}
