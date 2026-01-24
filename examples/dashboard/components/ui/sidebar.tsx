"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Sidebar({ element, children }: ComponentRenderProps) {
  const { position, width, className } = element.props as {
    position?: "left" | "right" | null;
    width?: number | null;
    className?: string | null;
  };

  return (
    <aside
      className={cn(
        "h-full border bg-card p-4",
        position === "right" ? "ml-auto" : "",
        className,
      )}
      style={{ width: width ?? 280 }}
    >
      {children}
    </aside>
  );
}
