export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-4" aria-label="Loading">
      <div className="h-32 animate-pulse rounded-lg bg-card motion-reduce:animate-none" />
      <div className="h-64 animate-pulse rounded-lg bg-card motion-reduce:animate-none" />
    </div>
  );
}
