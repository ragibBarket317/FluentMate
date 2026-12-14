"use client";

import { Button } from "@/components/ui/button";
import { signupRequest } from "../api";
import { useAuthSubmit } from "../hooks/use-auth-submit";
import { signupSchema } from "../schemas";
import { FormError } from "./form-error";
import { FormField } from "./form-field";

export function SignupForm() {
  const { isSubmitting, errorMessage, handleSubmit } = useAuthSubmit(signupSchema, signupRequest);

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField id="name" label="Name" autoComplete="name" required />
      <FormField id="email" label="Email" type="email" autoComplete="email" required />
      <FormField id="password" label="Password" type="password" autoComplete="new-password" required />
      <FormError message={errorMessage} />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account" : "Create account"}
      </Button>
    </form>
  );
}
