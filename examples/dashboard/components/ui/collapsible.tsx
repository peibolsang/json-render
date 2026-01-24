"use client";

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { ChevronDown } from "lucide-react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Collapsible({ element }: ComponentRenderProps) {
  const { bindPath, title, content, defaultOpen, className } =
    element.props as {
      bindPath?: string | null;
      title?: string | null;
      content?: string | null;
      defaultOpen?: boolean | null;
      className?: string | null;
    };

  const { data, set } = useData();
  const boundOpen =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as boolean | undefined)
      : undefined;

  return (
    <CollapsiblePrimitive.Root
      open={boundOpen ?? undefined}
      defaultOpen={defaultOpen ?? undefined}
      onOpenChange={(next) => bindPath && set(bindPath, next)}
      className={cn("rounded-md border p-4", className)}
    >
      <CollapsiblePrimitive.Trigger className="flex w-full items-center justify-between text-sm font-medium">
        {title ?? "Details"}
        <ChevronDown className="h-4 w-4" />
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="mt-3 text-sm text-muted-foreground">
        {content}
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  );
}
