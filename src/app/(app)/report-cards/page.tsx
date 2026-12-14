import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { ReportCardsView } from "@/features/exam/components/report-cards-view";

export default function ReportCardsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ReportCardsView />
    </Suspense>
  );
}
