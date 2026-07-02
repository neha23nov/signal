import { Instagram, Youtube, Music2 } from "lucide-react";
import clsx from "clsx";
import type { Platform } from "@/types";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";

const icons: Record<Platform, typeof Instagram> = {
  instagram: Instagram,
  youtube: Youtube,
  tiktok: Music2,
};

interface PlatformTabsProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

export function PlatformTabs({ selected, onChange }: PlatformTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Platform"
      className="inline-flex gap-1 p-1 rounded-xl bg-surface border border-border"
    >
      {PLATFORMS.map((p) => {
        const Icon = icons[p];
        const isActive = selected === p;
        return (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(p)}
         className={clsx(
  "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-[background-color,color,transform] duration-200 active:scale-95",
  isActive
    ? "bg-signal text-canvas scale-[1.02]"
    : "text-ink-muted hover:text-ink"
)}
          >
            <Icon className="w-3.5 h-3.5" strokeWidth={2.25} />
            {getPlatformLabel(p)}
          </button>
        );
      })}
    </div>
  );
}
