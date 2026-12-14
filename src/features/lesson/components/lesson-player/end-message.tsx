import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type EndMessageProps = {
  emoji: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

// Used for "out of hearts" and "couldn't save" screens.
export function EndMessage({ emoji, message, actionLabel, onAction }: EndMessageProps) {
  return (
    <Card className="space-y-5 text-center">
      <p className="text-5xl" aria-hidden>
        {emoji}
      </p>
      <p className="bangla text-lg">{message}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button size="lg" onClick={onAction}>
          {actionLabel}
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link href="/learn">Back to map</Link>
        </Button>
      </div>
    </Card>
  );
}
