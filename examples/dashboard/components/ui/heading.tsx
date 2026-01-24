"use client";

import React from "react";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Heading({ element }: ComponentRenderProps) {
  const { text, level, className } = element.props as {
    text: string;
    level?: string | null;
    className?: string | null;
  };
  const Tag = (level || "h2") as keyof React.JSX.IntrinsicElements;
  const sizes: Record<string, string> = {
    h1: "text-3xl",
    h2: "text-2xl",
    h3: "text-xl",
    h4: "text-lg",
  };
  return (
    <Tag
      className={cn(
        "mb-4 font-semibold tracking-tight",
        sizes[level || "h2"],
        className,
      )}
    >
      {text}
    </Tag>
  );
}
