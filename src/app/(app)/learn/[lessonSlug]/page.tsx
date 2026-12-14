import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { LessonLoader } from "@/features/lesson/components/lesson-loader";

export default function LessonPage({ params }: PageProps<"/learn/[lessonSlug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LessonLoader params={params} />
    </Suspense>
  );
}
