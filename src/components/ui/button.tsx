import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-brand text-zinc-950 border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-brand-hover active:translate-x-[1px] active:translate-y-[1px] active:shadow-none font-semibold",
      secondary: "btn-secondary-pixel font-semibold",
      outline:
        "bg-white text-zinc-900 border-2 border-zinc-900 hover:bg-brand-soft font-medium",
      ghost:
        "bg-transparent text-zinc-700 hover:bg-zinc-200/70 hover:text-zinc-950 font-medium",
      danger:
        "bg-red-600 text-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-red-700 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none font-semibold",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
      md: "h-10 px-4 text-sm rounded-lg gap-2",
      lg: "h-12 px-6 text-base rounded-xl gap-2.5",
      icon: "size-10 rounded-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex shrink-0 items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
