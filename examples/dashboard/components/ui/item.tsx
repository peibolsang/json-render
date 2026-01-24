"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Item({ element, children }: ComponentRenderProps) {
  const { title, description, value, className } = element.props as {
    title?: string | null;
    description?: string | null;
    value?: string | number | null;
    className?: string | null;
  };

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div>
        {title ? <div className="text-sm font-medium">{title}</div> : null}
        {description ? (
          <div className="text-xs text-muted-foreground">{description}</div>
        ) : null}
      </div>
      {children ??
        (value !== null && value !== undefined ? (
          <div className="text-sm">{value}</div>
        ) : null)}
    </div>
  );
}
