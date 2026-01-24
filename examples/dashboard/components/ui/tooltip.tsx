"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Tooltip({ element, children }: ComponentRenderProps) {
  const { content, triggerText, className } = element.props as {
    content?: string | null;
    triggerText?: string | null;
    className?: string | null;
  };

  if (!content) {
    return children ?? null;
  }

  return (
    <TooltipPrimitive.Provider>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>
          {children ?? (
            <span className="cursor-help text-sm underline decoration-dotted">
              {triggerText ?? "Hover"}
            </span>
          )}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Content
          className={cn(
            "z-50 rounded-md bg-foreground px-3 py-1 text-xs text-background shadow-md",
            className,
          )}
          sideOffset={4}
        >
          {content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
