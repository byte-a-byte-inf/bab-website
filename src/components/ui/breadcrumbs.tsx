import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Navegação estrutural (Breadcrumb)" className={cn("flex items-center", className)}>
      <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-600">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCurrent = item.current ?? isLast;

          return (
            <React.Fragment key={index}>
              {index > 0 && (
                <li aria-hidden="true" className="select-none text-zinc-400">
                  /
                </li>
              )}
              <li className="flex items-center">
                {!isCurrent && item.href ? (
                  <Link
                    href={item.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-950 hover:underline"
                    data-testid={`breadcrumb-link-${index}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="max-w-xs truncate font-extrabold text-zinc-950 sm:max-w-md"
                    aria-current="page"
                    data-testid={`breadcrumb-current-${index}`}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

