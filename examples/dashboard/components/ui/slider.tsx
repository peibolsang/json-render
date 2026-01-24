"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Slider({ element }: ComponentRenderProps) {
  const { bindPath, min, max, step, defaultValue, className } =
    element.props as {
      bindPath?: string | null;
      min?: number | null;
      max?: number | null;
      step?: number | null;
      defaultValue?: number | null;
      className?: string | null;
    };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as number | undefined)
      : undefined;

  return (
    <SliderPrimitive.Root
      className={cn(
        "relative flex w-full touch-none select-none items-center",
        className,
      )}
      value={value !== undefined ? [value] : undefined}
      defaultValue={value === undefined ? [defaultValue ?? 0] : undefined}
      min={min ?? 0}
      max={max ?? 100}
      step={step ?? 1}
      onValueChange={(next) => bindPath && set(bindPath, next[0])}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary bg-background" />
    </SliderPrimitive.Root>
  );
}
