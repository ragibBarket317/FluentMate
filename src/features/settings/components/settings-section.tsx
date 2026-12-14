import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

type SettingsSectionProps = {
  id: string;
  title: string;
  banglaHint: string;
  icon: LucideIcon;
  children: ReactNode;
};

export function SettingsSection({ id, title, banglaHint, icon: Icon, children }: SettingsSectionProps) {
  return (
    <Card className="space-y-5" aria-labelledby={id}>
      <div className="space-y-1">
        <h2 id={id} className="flex items-center gap-2 font-display text-xl tracking-wide">
          <Icon className="size-5 text-primary" aria-hidden />
          {title}
        </h2>
        <p className="bangla text-sm text-muted-foreground">{banglaHint}</p>
      </div>
      {children}
    </Card>
  );
}
