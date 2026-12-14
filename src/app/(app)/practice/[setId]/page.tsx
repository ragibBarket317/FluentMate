import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PracticeLoader } from "@/features/practice/components/practice-loader";

export default function PracticePage({ params }: PageProps<"/practice/[setId]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PracticeLoader params={params} />
    </Suspense>
  );
}
