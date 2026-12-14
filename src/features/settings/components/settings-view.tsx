import { Bot, Mail, ShieldCheck, UserRound, Volume2 } from "lucide-react";
import { getMySettings } from "@/features/settings/queries";
import { getTimeZoneList } from "@/features/settings/lib/timezone";
import { AiForm } from "./ai-form";
import { EmailForm } from "./email-form";
import { PasswordForm } from "./password-form";
import { ProfileForm } from "./profile-form";
import { SettingsSection } from "./settings-section";
import { SpeechForm } from "./speech-form";

export async function SettingsView() {
  const settings = await getMySettings();
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl tracking-wide">Settings</h1>
        <p className="bangla text-muted-foreground">সব সেটআপ এখানে। একবার সেট করো, তারপর শুধু প্র্যাকটিস 💪</p>
      </div>
      <SettingsSection id="profile-settings" title="Profile & daily goal" banglaHint="নাম, টাইমজোন আর রোজ কত মিনিট প্র্যাকটিস করবে।" icon={UserRound}>
        <ProfileForm profile={settings.profile} timeZones={getTimeZoneList()} />
      </SettingsSection>
      <SettingsSection id="email-settings" title="Email reminders" banglaHint="লেসন বাকি থাকলে মজার বাংলা মেইলে খোঁচা দেবো 😄" icon={Mail}>
        <EmailForm email={settings.email} />
      </SettingsSection>
      <SettingsSection id="ai-settings" title="AI coach (Groq)" banglaHint="এক্সট্রা প্র্যাকটিস প্রশ্ন বানানোর জন্য (আরও ফিচার আসছে)। কী না থাকলেও অ্যাপ চলবে, শুধু AI ফিচার বন্ধ থাকবে।" icon={Bot}>
        <AiForm ai={settings.ai} />
      </SettingsSection>
      <SettingsSection id="speech-settings" title="Speech" banglaHint="লেসনে কোন গলায়, কত স্পিডে English শুনবে।" icon={Volume2}>
        <SpeechForm speech={settings.speech} />
      </SettingsSection>
      <SettingsSection id="account-settings" title="Account" banglaHint="পাসওয়ার্ড বদলালে অন্য সব ডিভাইস থেকে লগ আউট হয়ে যাবে।" icon={ShieldCheck}>
        <PasswordForm />
      </SettingsSection>
    </div>
  );
}
