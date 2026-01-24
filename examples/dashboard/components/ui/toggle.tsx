"use client";

import * as TogglePrimitive from "@radix-ui/react-toggle";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Toggle({ element }: ComponentRenderProps) {
  const { bindPath, pressed, label, className } = element.props as {
    bindPath?: string | null;
    pressed?: boolean | null;
    label?: string | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const boundValue =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as boolean | undefined)
      : undefined;

  return (
    <TogglePrimitive.Root
      pressed={boundValue ?? pressed ?? undefined}
      onPressedChange={(next) => bindPath && set(bindPath, next)}
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
        className,
      )}
    >
      {label ?? "Toggle"}
    </TogglePrimitive.Root>
  );
}
