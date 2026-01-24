"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Text({ element }: ComponentRenderProps) {
  const { content, variant, color, className } = element.props as {
    content: string;
    variant?: string | null;
    color?: string | null;
    className?: string | null;
  };

  const variants: Record<string, string> = {
    body: "text-base",
    caption: "text-sm",
    label: "text-xs uppercase tracking-wide",
  };

  const colors: Record<string, string> = {
    default: "text-foreground",
    muted: "text-muted-foreground",
    success: "text-emerald-500",
    warning: "text-amber-500",
    danger: "text-red-500",
  };

  return (
    <p
      className={cn(
        "m-0",
        variants[variant || "body"],
        colors[color || "default"],
        className,
      )}
    >
      {content}
    </p>
  );
}
