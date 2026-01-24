"use client";

import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Pagination({ element }: ComponentRenderProps) {
  const { pagePath, totalPages, className } = element.props as {
    pagePath?: string | null;
    totalPages?: number | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const page =
    pagePath && pagePath.length > 0
      ? ((getByPath(data, pagePath) as number | undefined) ?? 1)
      : 1;
  const maxPages = Math.max(totalPages ?? 1, 1);

  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      <button
        className="rounded border px-2 py-1"
        onClick={() => pagePath && set(pagePath, Math.max(page - 1, 1))}
      >
        Prev
      </button>
      <span className="text-muted-foreground">
        Page {page} of {maxPages}
      </span>
      <button
        className="rounded border px-2 py-1"
        onClick={() => pagePath && set(pagePath, Math.min(page + 1, maxPages))}
      >
        Next
      </button>
    </div>
  );
}
