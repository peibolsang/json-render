"use client";

import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function ToggleGroup({ element }: ComponentRenderProps) {
  const { bindPath, type, options, className } = element.props as {
    bindPath?: string | null;
    type?: "single" | "multiple" | null;
    options?: Array<{ value: string; label: string }> | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | string[] | undefined)
      : undefined;

  return (
    <ToggleGroupPrimitive.Root
      type={type ?? "single"}
      value={value as never}
      onValueChange={(next) => bindPath && set(bindPath, next)}
      className={cn("inline-flex gap-2", className)}
    >
      {(options ?? []).map((option) => (
        <ToggleGroupPrimitive.Item
          key={option.value}
          value={option.value}
          className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm data-[state=on]:bg-accent data-[state=on]:text-accent-foreground"
        >
          {option.label}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}
