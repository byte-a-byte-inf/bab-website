"use client";

import * as React from "react";
import { Icon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import type { PythonErrorDetails } from "@/lib/python-runner";

interface PythonErrorCardProps {
  error: PythonErrorDetails;
  className?: string;
}

export function PythonErrorCard({ error, className = "" }: PythonErrorCardProps) {
  const title = error.friendlyTitlePt || "Erro no Código";
  const message = error.friendlyMessagePt || error.errorMessage;

  return (
    <div
      className={`rounded-lg border-2 border-red-700 bg-red-50/90 p-3.5 text-zinc-900 ${className}`}
      role="alert"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="alert" className="size-4 shrink-0 text-red-700" />
          <h4 className="text-sm font-bold text-red-950">{title}</h4>
        </div>

        {error.errorType && (
          <Badge variant="danger" className="font-mono text-[11px]">
            {error.errorType}
          </Badge>
        )}
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-red-900">{message}</p>

      {error.offendingCodeLine && (
        <div className="mt-2.5 flex items-center gap-2.5 rounded border border-red-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-900">
          <span className="select-none font-bold text-red-600">
            {error.errorLine}
          </span>
          <span className="select-none text-zinc-300">|</span>
          <code className="truncate">{error.offendingCodeLine}</code>
        </div>
      )}
    </div>
  );
}
