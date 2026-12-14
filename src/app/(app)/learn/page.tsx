import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { LevelMapView } from "@/features/course/components/level-map/level-map-view";

export default function LearnPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LevelMapView />
    </Suspense>
  );
}
