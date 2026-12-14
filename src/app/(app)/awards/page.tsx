import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { AwardsView } from "@/features/awards/components/awards-view";

export default function AwardsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AwardsView />
    </Suspense>
  );
}
