import { memo } from "react";
import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { AddToListButton } from "@/features/list/AddToListButton";
import { formatFollowers, formatEngagementRate } from "@/utils/formatters";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  onProfileClick?: (username: string) => void;
}

function ProfileCardImpl({ profile, platform, onProfileClick }: ProfileCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    onProfileClick?.(profile.username);
    navigate(`/profile/${profile.username}?platform=${platform}`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className="group rounded-xl border border-border bg-surface p-4 flex items-center gap-3 cursor-pointer hover:border-ink-faint hover:bg-surface-raised transition-colors"
    >
      <Avatar src={profile.picture} name={profile.fullname} />

      <div className="min-w-0 flex-1 text-left">
        <div className="flex items-center gap-0.5 font-medium text-ink truncate">
          <span className="truncate">@{profile.username}</span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <div className="text-sm text-ink-muted truncate">{profile.fullname}</div>
        <div className="mt-1 flex items-center gap-3 font-mono text-xs text-ink-faint">
          <span>{formatFollowers(profile.followers)} followers</span>
          {profile.engagement_rate !== undefined && (
            <span>{formatEngagementRate(profile.engagement_rate)} eng.</span>
          )}
        </div>
      </div>

      <AddToListButton profile={profile} platform={platform} />
    </div>
  );
}

export const ProfileCard = memo(ProfileCardImpl);
