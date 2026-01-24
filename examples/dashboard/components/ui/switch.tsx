"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Switch({ element }: ComponentRenderProps) {
  const { bindPath, checked, label, className } = element.props as {
    bindPath?: string | null;
    checked?: boolean | null;
    label?: string | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const boundValue =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as boolean | undefined)
      : undefined;

  return (
    <label className={cn("flex items-center gap-2 text-sm", className)}>
      <SwitchPrimitive.Root
        checked={boundValue ?? checked ?? undefined}
        onCheckedChange={(next) => bindPath && set(bindPath, next)}
        className="peer inline-flex h-5 w-9 items-center rounded-full border border-transparent bg-muted transition-colors data-[state=checked]:bg-primary"
      >
        <SwitchPrimitive.Thumb className="block h-4 w-4 translate-x-1 rounded-full bg-background transition-transform data-[state=checked]:translate-x-4" />
      </SwitchPrimitive.Root>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
