"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function ButtonGroup({ element, children }: ComponentRenderProps) {
  const { orientation, className, gap } = element.props as {
    orientation?: "horizontal" | "vertical" | null;
    className?: string | null;
    gap?: "sm" | "md" | "lg" | null;
  };

  const gapClass = gap === "sm" ? "gap-1" : gap === "lg" ? "gap-3" : "gap-2";

  return (
    <div
      className={cn(
        "inline-flex",
        orientation === "vertical" ? "flex-col" : "flex-row",
        gapClass,
        className,
      )}
    >
      {children}
    </div>
  );
}
