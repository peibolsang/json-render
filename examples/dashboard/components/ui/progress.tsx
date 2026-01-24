"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Progress({ element }: ComponentRenderProps) {
  const { value, max, className, indicatorClassName } = element.props as {
    value?: number | null;
    max?: number | null;
    className?: string | null;
    indicatorClassName?: string | null;
  };

  const safeMax = max ?? 100;
  const percent = Math.min(Math.max((value ?? 0) / safeMax, 0), 1) * 100;

  return (
    <div className={cn("h-2 w-full rounded-full bg-muted", className)}>
      <div
        className={cn(
          "h-full rounded-full bg-primary transition-all",
          indicatorClassName,
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
