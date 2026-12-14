import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { SettingsView } from "@/features/settings/components/settings-view";

export default function SettingsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SettingsView />
    </Suspense>
  );
}
