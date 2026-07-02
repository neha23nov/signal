import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <BadgeCheck
      className="animate-badge-check inline-block w-4 h-4 text-signal ml-1 -mt-0.5"
      strokeWidth={2.5}
      aria-label="Verified account"
    />
  );
}