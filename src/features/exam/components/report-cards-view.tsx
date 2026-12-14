import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getMyReportCards } from "../queries";
import { ReportCardView } from "./report-card-view";

export async function ReportCardsView() {
  const cards = await getMyReportCards();
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl tracking-wide">Report cards</h1>
        <p className="bangla text-muted-foreground">প্রতিটা লেভেল এক্সামের রেজাল্ট এখানে জমা থাকে 🎓</p>
      </div>
      {cards.length === 0 && (
        <Card className="space-y-3 text-center">
          <p className="bangla">এখনো কোনো রিপোর্ট কার্ড নেই। লেভেলের সব লেসন শেষ করলে এক্সাম খুলবে!</p>
          <Button asChild>
            <Link href="/learn">Go to the map</Link>
          </Button>
        </Card>
      )}
      {cards.map((card) => (
        <ReportCardView key={card.id} card={card} />
      ))}
    </div>
  );
}
