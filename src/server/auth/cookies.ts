// No "server-only" here: proxy.ts also uses this file.

export const ACCESS_COOKIE = "fm_access";
export const REFRESH_COOKIE = "fm_refresh";

const FIFTEEN_MINUTES = 60 * 15;
const THIRTY_DAYS = 60 * 60 * 24 * 30;

type CookieOptions = {
  httpOnly: boolean;
  secure: boolean;
  sameSite: "lax";
  path: string;
  maxAge: number;
};

function baseOptions(maxAge: number): CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  };
}

export const accessCookieOptions = baseOptions(FIFTEEN_MINUTES);
export const refreshCookieOptions = baseOptions(THIRTY_DAYS);
