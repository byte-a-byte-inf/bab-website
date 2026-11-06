import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface MarkdownViewProps {
  content: string;
  className?: string;
}

export function MarkdownView({ content, className }: MarkdownViewProps) {
  return (
    <div
      className={cn(
        "prose prose-zinc max-w-none text-sm leading-relaxed text-zinc-900",
        "prose-headings:font-bold prose-headings:text-zinc-950",
        "prose-h1:text-xl prose-h2:text-lg prose-h3:text-base",
        "prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5",
        "prose-code:rounded prose-code:border prose-code:border-zinc-300 prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-code:font-semibold prose-code:text-zinc-900 prose-code:before:content-none prose-code:after:content-none",
        "prose-pre:rounded-lg prose-pre:border-2 prose-pre:border-zinc-900 prose-pre:bg-zinc-950 prose-pre:p-3 prose-pre:text-zinc-100",
        className
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content || "*Nenhum enunciado informado.*"}
      </ReactMarkdown>
    </div>
  );
}

