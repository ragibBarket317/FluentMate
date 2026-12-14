import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

type AuthCardProps = {
  title: string;
  banglaLine: string;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  children: ReactNode;
};

export function AuthCard({
  title,
  banglaLine,
  footerText,
  footerLinkLabel,
  footerHref,
  children,
}: AuthCardProps) {
  return (
    <Card className="neon-glow w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <p className="font-display text-3xl tracking-wide text-primary neon-text">{siteConfig.name}</p>
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="bangla text-sm text-muted-foreground">{banglaLine}</p>
      </div>
      {children}
      <p className="text-center text-sm text-muted-foreground">
        {footerText}{" "}
        <Link href={footerHref} className="font-semibold text-primary hover:underline">
          {footerLinkLabel}
        </Link>
      </p>
    </Card>
  );
}
