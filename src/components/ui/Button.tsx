import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "signal";
  size?: "sm" | "md";
  icon?: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-[background-color,border-color,color,transform] duration-150 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer active:scale-95";

const variants = {
  primary: "bg-ink text-canvas hover:bg-ink/90",
  secondary:
    "bg-surface-raised text-ink border border-border hover:border-ink-faint",
  ghost: "text-ink-muted hover:text-ink hover:bg-surface-raised",
  signal: "bg-signal text-canvas hover:bg-signal/90",
};

const sizes = {
  sm: "text-xs px-2.5 py-1.5",
  md: "text-sm px-3.5 py-2",
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
