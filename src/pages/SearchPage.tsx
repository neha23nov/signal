import { useCallback, useMemo, useState } from "react";
import type { Platform } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import { PlatformTabs } from "@/features/search/PlatformTabs";
import { SearchInput } from "@/features/search/SearchInput";
import { ProfileGrid } from "@/features/search/ProfileGrid";
import { extractProfiles, filterProfiles, getPlatformLabel } from "@/utils/dataHelpers";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, 200);

  // Re-computed only when platform or the debounced query actually changes,
  // not on every keystroke.
  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(
    () => filterProfiles(allProfiles, debouncedQuery),
    [allProfiles, debouncedQuery]
  );

  const handlePlatformChange = useCallback((p: Platform) => {
    setPlatform(p);
    setSearchQuery("");
  }, []);

  const handleProfileClick = useCallback((username: string) => {
    // Hook for analytics/instrumentation.
    console.log("Clicked profile:", username);
  }, []);

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          Find your next creator
        </h1>
        <p className="text-ink-muted text-sm mt-1">
          Browse top {getPlatformLabel(platform).toLowerCase()} accounts and build your shortlist.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
        <PlatformTabs selected={platform} onChange={handlePlatformChange} />
        <SearchInput value={searchQuery} onChange={setSearchQuery} />
      </div>

      <p className="font-mono text-xs text-ink-faint mb-4">
        {filtered.length} / {allProfiles.length} creators
      </p>

      <ProfileGrid
        profiles={filtered}
        platform={platform}
        onProfileClick={handleProfileClick}
      />
    </AppShell>
  );
}
