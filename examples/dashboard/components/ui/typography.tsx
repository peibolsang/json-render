"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Typography({ element }: ComponentRenderProps) {
  const { text, variant, align, className } = element.props as {
    text?: string | null;
    variant?: "display" | "title" | "subtitle" | "body" | "caption" | null;
    align?: "left" | "center" | "right" | null;
    className?: string | null;
  };

  const variants: Record<string, string> = {
    display: "text-4xl font-semibold tracking-tight",
    title: "text-2xl font-semibold",
    subtitle: "text-lg text-muted-foreground",
    body: "text-base",
    caption: "text-sm text-muted-foreground",
  };

  return (
    <p
      className={cn(
        variants[variant || "body"],
        align === "center"
          ? "text-center"
          : align === "right"
            ? "text-right"
            : "text-left",
        className,
      )}
    >
      {text}
    </p>
  );
}
