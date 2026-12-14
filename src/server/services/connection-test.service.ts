import "server-only";
import type { UserDocument } from "@/server/models/user.model";
import { listGroqModels } from "@/server/ai/groq-client";
import { sendEmail } from "@/server/email/send-email";
import { badRequest } from "@/server/http/app-error";
import type { ConnectionTestResult } from "@/features/settings/types";
import { getUserSettings, readSavedKey } from "./settings.service";

export async function testGroqConnection(user: UserDocument): Promise<ConnectionTestResult> {
  const settings = await getUserSettings(user._id.toString());
  const apiKey = readSavedKey(settings.groqKeyEncrypted);
  if (!apiKey) {
    throw badRequest("Save your Groq API key first, then test it.");
  }
  const models = await listGroqModels(apiKey);
  const modelExists = models.includes(settings.groqModel);
  return {
    message: modelExists
      ? `Connected! ${settings.groqModel} is ready.`
      : `Connected, but "${settings.groqModel}" is not in your Groq model list. Pick one from the list and save.`,
    models,
  };
}

export async function sendTestEmail(user: UserDocument): Promise<ConnectionTestResult> {
  const settings = await getUserSettings(user._id.toString());
  const result = await sendEmail(
    { apiKey: readSavedKey(settings.resendKeyEncrypted), from: settings.emailFrom },
    {
      to: user.email,
      subject: "FluentMate test email 🎉",
      html: "<p>হ্যালো! এটা FluentMate-এর টেস্ট ইমেইল। এই মেইল পেয়েছ মানে রিমাইন্ডার রেডি, এবার ফাঁকি দিলে ধরা খাবে 😄</p>",
    },
  );
  return {
    message:
      result === "sent"
        ? `Test email sent to ${user.email}.`
        : "No Resend key saved, so the email was printed in the server console instead.",
  };
}
