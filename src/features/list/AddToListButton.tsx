import { useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import clsx from "clsx";
import { useListStore } from "@/store/listStore";
import type { Platform, UserProfileSummary } from "@/types";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  /** "icon" for compact card use, "full" for the profile detail page */
  variant?: "icon" | "full";
  onToggle?: (event: React.MouseEvent) => void;
}

export function AddToListButton({
  profile,
  platform,
  variant = "icon",
  onToggle,
}: AddToListButtonProps) {
  const isSaved = useListStore((s) => s.isSaved(platform, profile.user_id));
  const toggleProfile = useListStore((s) => s.toggleProfile);
  // Bumped on every click so the icon remounts and its pop animation replays,
  // whether saving or un-saving — but never on initial load from persisted storage.
  const [popKey, setPopKey] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleProfile(profile, platform);
    setPopKey((k) => k + 1);
    onToggle?.(e);
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSaved}
        className={clsx(
          "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer border active:scale-95",
          isSaved
            ? "bg-signal-soft text-signal border-signal-border hover:bg-signal-soft/70"
            : "bg-ink text-canvas border-ink hover:bg-ink/90"
        )}
      >
        <span key={popKey} className={clsx(popKey > 0 && "animate-bookmark-pop", "inline-flex")}>
          {isSaved ? (
            <BookmarkCheck className="w-4 h-4" strokeWidth={2.25} />
          ) : (
            <Bookmark className="w-4 h-4" strokeWidth={2.25} />
          )}
        </span>
        {isSaved ? "Saved to shortlist" : "Add to shortlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${profile.fullname} from shortlist` : `Add ${profile.fullname} to shortlist`}
      className={clsx(
        "w-9 h-9 shrink-0 rounded-lg flex items-center justify-center border transition-colors duration-150 cursor-pointer active:scale-90",
        isSaved
          ? "bg-signal-soft text-signal border-signal-border"
          : "bg-transparent text-ink-faint border-border hover:text-ink hover:border-ink-faint"
      )}
    >
      <span key={popKey} className={clsx(popKey > 0 && "animate-bookmark-pop", "inline-flex")}>
        {isSaved ? (
          <BookmarkCheck className="w-4 h-4" strokeWidth={2.25} />
        ) : (
          <Bookmark className="w-4 h-4" strokeWidth={2} />
        )}
      </span>
    </button>
  );
}