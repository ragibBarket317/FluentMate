import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-lg border border-border bg-card/80 p-6 text-card-foreground backdrop-blur", className)}
      {...props}
    />
  );
}
