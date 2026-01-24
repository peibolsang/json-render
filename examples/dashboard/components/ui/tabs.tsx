"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Tabs({ element }: ComponentRenderProps) {
  const { items, defaultValue, className } = element.props as {
    items?: Array<{ value: string; label: string; content: string }> | null;
    defaultValue?: string | null;
    className?: string | null;
  };

  if (!items || items.length === 0) {
    return null;
  }

  const initial = defaultValue ?? items[0]?.value;

  return (
    <TabsPrimitive.Root
      defaultValue={initial}
      className={cn("w-full", className)}
    >
      <TabsPrimitive.List className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            className="inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground"
          >
            {item.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {items.map((item) => (
        <TabsPrimitive.Content
          key={item.value}
          value={item.value}
          className="mt-3 text-sm"
        >
          {item.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}
