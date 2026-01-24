"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Label({ element }: ComponentRenderProps) {
  const { text, htmlFor, className } = element.props as {
    text?: string | null;
    htmlFor?: string | null;
    className?: string | null;
  };

  return (
    <LabelPrimitive.Root
      htmlFor={htmlFor ?? undefined}
      className={cn("text-sm font-medium leading-none", className)}
    >
      {text}
    </LabelPrimitive.Root>
  );
}
