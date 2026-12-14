import { AuthCard } from "@/features/auth/components/auth-card";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      banglaLine="ফিরে আসছো? দারুণ! English তোমাকে খুব মিস করছিল 😄"
      footerText="New here?"
      footerLinkLabel="Create account"
      footerHref="/signup"
    >
      <LoginForm />
    </AuthCard>
  );
}
