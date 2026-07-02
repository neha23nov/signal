import { useEffect } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { X, Bookmark, Trash2 } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useListStore, selectSavedList } from "@/store/listStore";
import { useUIStore } from "@/store/uiStore";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { formatFollowers } from "@/utils/formatters";
import { savedProfileKey } from "@/types";

export function ListDrawer() {
  const isOpen = useUIStore((s) => s.isDrawerOpen);
  const closeDrawer = useUIStore((s) => s.closeDrawer);
  const items = useListStore(useShallow(selectSavedList));
  const removeProfile = useListStore((s) => s.removeProfile);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDrawer]);

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shortlist"
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-96 bg-surface border-l border-border shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-border-soft shrink-0">
          <h2 className="font-display font-semibold text-ink flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-signal" />
            Shortlist
            <span className="font-mono text-xs text-ink-faint">{items.length}</span>
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shortlist"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-raised active:scale-90 transition-[color,background-color,transform] duration-150 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <EmptyState
              icon={<Bookmark className="w-5 h-5" />}
              title="No profiles saved yet"
              description="Add creators to your shortlist from the search results or their profile page."
            />
          ) : (
            <ul className="divide-y divide-border-soft">
              {items.map((profile, index) => {
                const key = savedProfileKey(profile.platform, profile.user_id);
                return (
                  <li
                    key={key}
                    style={{ "--stagger-delay": `${Math.min(index, 8) * 30}ms` } as CSSProperties}
                    className="animate-card-in flex items-center gap-3 px-5 py-3 group hover:bg-surface-raised transition-colors duration-150"
                  >
                    <button
                      type="button"
                      className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                      onClick={() => {
                        closeDrawer();
                        navigate(`/profile/${profile.username}?platform=${profile.platform}`);
                      }}
                    >
                      <Avatar src={profile.picture} name={profile.fullname} size="sm" />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink truncate">
                          {profile.fullname}
                        </span>
                        <span className="block text-xs text-ink-muted truncate">
                          @{profile.username} ·{" "}
                          <span className="font-mono">{formatFollowers(profile.followers)}</span>
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeProfile(key)}
                      aria-label={`Remove ${profile.fullname} from shortlist`}
                      className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-ink-faint hover:text-signal hover:bg-signal-soft active:scale-90 cursor-pointer transition-[color,background-color,transform] duration-150"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-border-soft shrink-0">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-center"
              onClick={() => useListStore.getState().clear()}
            >
              Clear shortlist
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}