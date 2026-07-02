import { UserSearch } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "./ProfileCard";
import { EmptyState } from "@/components/ui/EmptyState";

interface ProfileGridProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  onProfileClick: (username: string) => void;
}

export function ProfileGrid({ profiles, platform, onProfileClick }: ProfileGridProps) {
  if (profiles.length === 0) {
    return (
      <EmptyState
        icon={<UserSearch className="w-5 h-5" />}
        title="No creators found"
        description="Try a different search term or switch platforms."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.user_id}
          profile={profile}
          platform={platform}
          onProfileClick={onProfileClick}
        />
      ))}
    </div>
  );
}
