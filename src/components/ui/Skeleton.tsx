import clsx from "clsx";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx("animate-shimmer rounded-md", className)}
      aria-hidden="true"
    />
  );
}

export function ProfileCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 flex items-center gap-3">
      <Skeleton className="w-12 h-12 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}