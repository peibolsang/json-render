"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Separator({ element }: ComponentRenderProps) {
  const { orientation, decorative, className } = element.props as {
    orientation?: "horizontal" | "vertical" | null;
    decorative?: boolean | null;
    className?: string | null;
  };

  return (
    <SeparatorPrimitive.Root
      decorative={decorative ?? true}
      orientation={orientation ?? "horizontal"}
      className={cn(
        "shrink-0 bg-border",
        orientation === "vertical" ? "h-full w-px" : "h-px w-full",
        className,
      )}
    />
  );
}
