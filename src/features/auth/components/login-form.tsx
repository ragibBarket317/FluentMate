"use client";

import { Button } from "@/components/ui/button";
import { loginRequest } from "../api";
import { useAuthSubmit } from "../hooks/use-auth-submit";
import { loginSchema } from "../schemas";
import { FormError } from "./form-error";
import { FormField } from "./form-field";

export function LoginForm() {
  const { isSubmitting, errorMessage, handleSubmit } = useAuthSubmit(loginSchema, loginRequest);

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField id="email" label="Email" type="email" autoComplete="email" required />
      <FormField id="password" label="Password" type="password" autoComplete="current-password" required />
      <FormError message={errorMessage} />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Logging in" : "Log in"}
      </Button>
    </form>
  );
}
