import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="animate-card-in rounded-lg border border-border bg-surface p-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink-faint">
      <div className="text-xs text-ink-muted mb-1">{label}</div>
      <div className="font-mono text-lg font-medium text-ink">{value}</div>
    </div>
  );
}