"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Spinner({ element }: ComponentRenderProps) {
  const { size, className } = element.props as {
    size?: number | null;
    className?: string | null;
  };

  const dimension = size ?? 24;

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-muted border-t-primary",
        className,
      )}
      style={{ width: dimension, height: dimension }}
    />
  );
}
