import { apiRequest } from "@/lib/api-client";
import type { SessionUser } from "@/features/user/types";
import type { LoginInput, SignupInput } from "./schemas";

type AuthResult = {
  user: SessionUser;
};

export function loginRequest(input: LoginInput): Promise<AuthResult> {
  return apiRequest<AuthResult>("/auth/login", { method: "POST", body: JSON.stringify(input) });
}

export function signupRequest(input: SignupInput): Promise<AuthResult> {
  return apiRequest<AuthResult>("/auth/signup", { method: "POST", body: JSON.stringify(input) });
}
