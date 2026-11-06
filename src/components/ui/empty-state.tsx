import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type EmptyIllustration =
  | "computer"
  | "folder"
  | "folder-cursor"
  | "folder+cursor"
  | "cursor";

const ILLUSTRATION_MAP: Record<EmptyIllustration, string> = {
  computer: "/assets/computer.svg",
  folder: "/assets/folder.svg",
  "folder-cursor": "/assets/folder+cursor.svg",
  "folder+cursor": "/assets/folder+cursor.svg",
  cursor: "/assets/cursor.svg",
};

export interface EmptyStateProps {
  illustration?: EmptyIllustration;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  illustration = "folder-cursor",
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-zinc-400 bg-white px-6 py-12 text-center",
        className
      )}
    >
      <div className="flex size-20 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-white p-3 shadow-pixel-sm">
        <Image
          src={
            ILLUSTRATION_MAP[illustration] || ILLUSTRATION_MAP["folder-cursor"]
          }
          alt={title}
          width={56}
          height={56}
          className="h-12 w-auto object-contain"
        />
      </div>
      <div className="flex max-w-md flex-col gap-1">
        <h3 className="text-base font-bold text-zinc-950">{title}</h3>
        <p className="text-sm text-zinc-600">{description}</p>
      </div>
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}

