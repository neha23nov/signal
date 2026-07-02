import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { AddToListButton } from "@/features/list/AddToListButton";
import { StatCard } from "@/features/profile/StatCard";
import type { FullUserProfile, ProfileDetailResponse, Platform } from "@/types";
import { formatCount, formatEngagementRate, formatFollowers } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") as Platform) || "instagram";
  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "not-found">("loading");

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    loadProfileByUsername(username).then((data) => {
      if (cancelled) return;
      setProfileData(data);
      setStatus(data ? "loaded" : "not-found");
    });

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (!username) {
    return (
      <AppShell>
        <EmptyState
          icon={<ArrowLeft className="w-5 h-5" />}
          title="Invalid profile"
          action={
            <Link to="/" className="text-sm text-signal hover:underline">
              Back to search
            </Link>
          }
        />
      </AppShell>
    );
  }

  const BackLink = (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink mb-5 transition-colors"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      Back to search
    </Link>
  );

  if (status === "loading") {
    return (
      <AppShell>
        {BackLink}
<div className="animate-card-in flex flex-col sm:flex-row gap-6 items-start max-w-2xl mx-auto">
          <Skeleton className="w-20 h-20 rounded-full shrink-0" />
          <div className="flex-1 space-y-3 w-full">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      </AppShell>
    );
  }

  if (status === "not-found" || !profileData) {
    return (
      <AppShell>
        {BackLink}
        <EmptyState
          icon={<ArrowLeft className="w-5 h-5" />}
          title="Profile not found"
          description={`We couldn't load details for @${username}.`}
          action={
            <Link to="/" className="text-sm text-signal hover:underline">
              Back to search
            </Link>
          }
        />
      </AppShell>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;

  return (
    <AppShell>
      {BackLink}

      <div className="flex flex-col sm:flex-row gap-6 items-start max-w-2xl mx-auto">
        <Avatar src={user.picture} name={user.fullname} size="lg" />

        <div className="flex-1 w-full text-left">
          <h1 className="text-xl font-display font-semibold text-ink flex items-center flex-wrap">
            {user.fullname}
            <VerifiedBadge verified={user.is_verified} />
          </h1>
          <p className="text-ink-muted text-sm">@{user.username}</p>
          <p className="font-mono text-xs text-ink-faint mt-1 uppercase tracking-wide">
            {platform}
          </p>

          {user.description && (
            <p className="mt-3 text-sm text-ink/90 leading-relaxed">{user.description}</p>
          )}

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <StatCard label="Followers" value={formatFollowers(user.followers)} />
            <StatCard
              label="Engagement rate"
              value={formatEngagementRate(user.engagement_rate)}
            />
            {user.posts_count !== undefined && (
              <StatCard label="Posts" value={formatCount(user.posts_count)} />
            )}
            {user.avg_likes !== undefined && (
              <StatCard label="Avg likes" value={formatFollowers(user.avg_likes)} />
            )}
            {user.avg_comments !== undefined && (
              <StatCard label="Avg comments" value={formatCount(user.avg_comments)} />
            )}
            {user.avg_views !== undefined && user.avg_views > 0 && (
              <StatCard label="Avg views" value={formatFollowers(user.avg_views)} />
            )}
            {user.engagements !== undefined && (
              <StatCard label="Engagements" value={formatCount(user.engagements)} />
            )}
          </div>

          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <AddToListButton profile={user} platform={platform} variant="full" />

            {user.url && (
              <a
                href={user.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
              >
                View on platform
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
