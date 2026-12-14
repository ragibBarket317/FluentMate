import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { ExamLoader } from "@/features/exam/components/exam-loader";

export default function ExamPage({ params }: PageProps<"/exam/[levelNumber]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ExamLoader params={params} />
    </Suspense>
  );
}
