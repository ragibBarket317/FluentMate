import "server-only";
import { badRequest } from "@/server/http/app-error";

export type EmailConfig = {
  apiKey: string | null;
  from: string;
};

export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

// Plain fetch to Resend's API, so we don't need the SDK. Without a key, the email is printed instead.
export async function sendEmail(config: EmailConfig, message: EmailMessage): Promise<"sent" | "printed"> {
  if (!config.apiKey) {
    console.log(`[email] To: ${message.to}\nSubject: ${message.subject}\n${message.html}`);
    return "printed";
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: config.from, to: [message.to], subject: message.subject, html: message.html }),
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { message?: string };
    throw badRequest(`Resend couldn't send the email: ${body.message ?? `error ${response.status}`}`);
  }
  return "sent";
}
