import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-16 px-6">
     <div className="animate-float w-12 h-12 rounded-full bg-surface-raised border border-border flex items-center justify-center text-ink-faint">
  {icon}
</div>
      <div className="space-y-1">
        <p className="font-display font-semibold text-ink">{title}</p>
        {description && (
          <p className="text-sm text-ink-muted max-w-sm">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
