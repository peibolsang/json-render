"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function RadioGroup({ element }: ComponentRenderProps) {
  const { bindPath, options, className } = element.props as {
    bindPath?: string | null;
    options?: Array<{ value: string; label: string }> | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | undefined)
      : undefined;

  return (
    <RadioGroupPrimitive.Root
      value={value}
      onValueChange={(next) => bindPath && set(bindPath, next)}
      className={cn("grid gap-2", className)}
    >
      {(options ?? []).map((option) => (
        <label key={option.value} className="flex items-center gap-2 text-sm">
          <RadioGroupPrimitive.Item
            value={option.value}
            className="h-4 w-4 rounded-full border border-primary text-primary"
          >
            <RadioGroupPrimitive.Indicator className="flex h-full w-full items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-primary" />
            </RadioGroupPrimitive.Indicator>
          </RadioGroupPrimitive.Item>
          {option.label}
        </label>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
