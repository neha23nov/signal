import { Link } from "react-router-dom";
import { Bookmark, Radar } from "lucide-react";
import { useListStore, selectListCount } from "@/store/listStore";
import { useUIStore } from "@/store/uiStore";

export function Header() {
  const count = useListStore(selectListCount);
  const toggleDrawer = useUIStore((s) => s.toggleDrawer);

  return (
    <header className="sticky top-0 z-30 border-b border-border-soft bg-canvas/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-signal-soft border border-signal-border flex items-center justify-center text-signal transition-transform duration-300 group-hover:rotate-45">
            <Radar className="w-4.5 h-4.5" strokeWidth={2.25} />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight text-ink">
            Signal
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-ink-faint uppercase tracking-wider ml-1 mt-0.5">
            creator scouting
          </span>
        </Link>

        <button
          type="button"
          onClick={toggleDrawer}
          className="relative inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink-faint active:scale-95 cursor-pointer"
          aria-label={`Open shortlist, ${count} saved profile${count === 1 ? "" : "s"}`}
        >
          <Bookmark className="w-4 h-4" strokeWidth={2} />
          <span className="hidden sm:inline">Shortlist</span>
          {count > 0 && (
            <span
              key={count}
              className="animate-badge-pop inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full bg-signal text-canvas font-mono text-[11px] font-semibold"
            >
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}