"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Resizable({ element, children }: ComponentRenderProps) {
  const { direction, minWidth, minHeight, className } = element.props as {
    direction?: "horizontal" | "vertical" | "both" | null;
    minWidth?: number | null;
    minHeight?: number | null;
    className?: string | null;
  };

  const resize =
    direction === "horizontal"
      ? "horizontal"
      : direction === "vertical"
        ? "vertical"
        : "both";

  return (
    <div
      className={cn("rounded-md border bg-card p-4", className)}
      style={{
        resize,
        overflow: "auto",
        minWidth: minWidth ?? undefined,
        minHeight: minHeight ?? undefined,
      }}
    >
      {children}
    </div>
  );
}
