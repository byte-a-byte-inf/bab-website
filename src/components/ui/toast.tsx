"use client";

import * as React from "react";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface ToastProps {
  open: boolean;
  onClose: () => void;
  type?: "success" | "error" | "info";
  message: string;
  duration?: number;
  className?: string;
}

export function Toast({
  open,
  onClose,
  type = "success",
  message,
  duration = 4000,
  className,
}: ToastProps) {
  React.useEffect(() => {
    if (!open || duration <= 0) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const isSuccess = type === "success";
  const isError = type === "error";

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-5 right-5 z-50 flex max-w-md items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-xs font-semibold shadow-pixel transition-all animate-in fade-in slide-in-from-bottom-2",
        isSuccess && "border-emerald-800 bg-emerald-50 text-emerald-950",
        isError && "border-red-800 bg-red-50 text-red-950",
        !isSuccess && !isError && "border-zinc-900 bg-white text-zinc-950",
        className
      )}
      data-testid="feedback-banner"
    >
      <div className="flex items-center gap-2.5">
        <Icon
          name={isSuccess ? "check" : isError ? "alert" : "sparkles"}
          className={cn(
            "size-4 shrink-0",
            isSuccess && "text-emerald-700",
            isError && "text-red-700"
          )}
        />
        <span>{message}</span>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar notificação"
        className="ml-2 inline-flex size-5 shrink-0 items-center justify-center rounded text-zinc-500 transition-colors hover:bg-zinc-200/50 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
      >
        <Icon name="close" className="size-3.5" />
      </button>
    </div>
  );
}

