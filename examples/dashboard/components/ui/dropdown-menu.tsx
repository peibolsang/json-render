"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function DropdownMenu({ element, onAction }: ComponentRenderProps) {
  const { triggerLabel, items, className } = element.props as {
    triggerLabel?: string | null;
    items?: Array<{
      label: string;
      action?: string | null;
      disabled?: boolean | null;
    }> | null;
    className?: string | null;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <DropdownMenuPrimitive.Root>
      <DropdownMenuPrimitive.Trigger className="inline-flex items-center rounded-md border px-3 py-2 text-sm">
        {triggerLabel ?? "Menu"}
      </DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Content
        className={cn(
          "z-50 min-w-[180px] rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
          className,
        )}
        align="start"
      >
        {items.map((item) => (
          <DropdownMenuPrimitive.Item
            key={item.label}
            disabled={!!item.disabled}
            className="cursor-default select-none rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent"
            onSelect={() => item.action && onAction?.({ name: item.action })}
          >
            {item.label}
          </DropdownMenuPrimitive.Item>
        ))}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Root>
  );
}
