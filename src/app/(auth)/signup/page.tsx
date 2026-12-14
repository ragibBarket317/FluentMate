import { AuthCard } from "@/features/auth/components/auth-card";
import { SignupForm } from "@/features/auth/components/signup-form";

export default function SignupPage() {
  return (
    <AuthCard
      title="Start your quest"
      banglaLine="ইংরেজির ভয়কে আজ থেকে বাই বাই! চলো লেভেল ১ থেকে শুরু করি 🚀"
      footerText="Already have an account?"
      footerLinkLabel="Log in"
      footerHref="/login"
    >
      <SignupForm />
    </AuthCard>
  );
}
