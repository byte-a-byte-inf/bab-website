import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "default" | "success" | "warning" | "danger" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    brand: "bg-brand text-zinc-950 border border-zinc-900 font-semibold",
    default: "bg-zinc-200 text-zinc-800 border border-zinc-300 font-medium",
    success:
      "bg-emerald-100 text-emerald-900 border border-emerald-700/30 font-semibold",
    warning:
      "bg-amber-100 text-amber-900 border border-amber-700/30 font-semibold",
    danger: "bg-red-100 text-red-900 border border-red-700/30 font-semibold",
    outline: "bg-white text-zinc-800 border border-zinc-900 font-medium",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

