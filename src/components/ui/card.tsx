import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "brand" | "success" | "danger";
}

export function Card({
  className,
  variant = "default",
  ...props
}: CardProps) {
  const variants: Record<NonNullable<CardProps["variant"]>, string> = {
    default: "border-zinc-900 shadow-pixel",
    brand: "border-zinc-900 shadow-pixel-brand",
    success: "border-emerald-700 shadow-[3px_3px_0px_0px_#047857]",
    danger: "border-red-700 shadow-[3px_3px_0px_0px_#B91C1C]",
  };

  return (
    <div
      className={cn(
        "rounded-xl border-2 bg-white text-zinc-900",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 p-6 pb-4", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-bold leading-snug tracking-tight text-zinc-950",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm text-zinc-600", className)} {...props} />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-t border-zinc-200 px-6 py-4",
        className
      )}
      {...props}
    />
  );
}

