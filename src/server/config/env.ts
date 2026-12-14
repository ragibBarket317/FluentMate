import "server-only";
import { z } from "zod";

const envSchema = z.object({
  MONGODB_URI: z.string().min(1, "MONGODB_URI is missing"),
  JWT_ACCESS_SECRET: z.string().min(16, "JWT_ACCESS_SECRET is too short"),
  JWT_REFRESH_SECRET: z.string().min(16, "JWT_REFRESH_SECRET is too short"),
  SETTINGS_ENCRYPTION_KEY: z.string().min(16, "SETTINGS_ENCRYPTION_KEY is too short"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  CRON_SECRET: z.string().min(1).optional(),
});

export type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

// A line like `CRON_SECRET=` in .env gives an empty string. Treat it as "not set".
function withoutEmptyValues(source: NodeJS.ProcessEnv): Record<string, string | undefined> {
  const result: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(source)) {
    if (value !== "") {
      result[key] = value;
    }
  }
  return result;
}

export function getEnv(): Env {
  if (!cachedEnv) {
    cachedEnv = envSchema.parse(withoutEmptyValues(process.env));
  }
  return cachedEnv;
}
