import { Swords } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { SessionUser } from "@/features/user/types";

type WelcomeCardProps = {
  user: SessionUser;
};

export function WelcomeCard({ user }: WelcomeCardProps) {
  return (
    <Card className="neon-glow space-y-3">
      <div className="flex items-center gap-3">
        <Swords className="size-8 text-accent" aria-hidden />
        <h1 className="font-display text-3xl tracking-wide">Hi, {user.name}!</h1>
      </div>
      <p className="bangla text-muted-foreground">
        আজকের টার্গেট: {user.dailyGoalMinutes} মিনিট English প্র্যাকটিস। মোবাইল রেখে আসো, বস ফাইট শুরু হচ্ছে! 💪
      </p>
    </Card>
  );
}
