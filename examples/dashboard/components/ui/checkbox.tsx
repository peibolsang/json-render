"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Checkbox({ element }: ComponentRenderProps) {
  const { bindPath, checked, defaultChecked, label, disabled, className } =
    element.props as {
      bindPath?: string | null;
      checked?: boolean | null;
      defaultChecked?: boolean | null;
      label?: string | null;
      disabled?: boolean | null;
      className?: string | null;
    };

  const { data, set } = useData();
  const boundValue =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as boolean | undefined)
      : undefined;

  return (
    <label className={cn("flex items-center gap-2 text-sm", className)}>
      <CheckboxPrimitive.Root
        checked={boundValue ?? checked ?? undefined}
        defaultChecked={defaultChecked ?? undefined}
        onCheckedChange={(value) => {
          if (bindPath) {
            set(bindPath, value === true);
          }
        }}
        disabled={!!disabled}
        className="peer h-4 w-4 shrink-0 rounded border border-primary text-primary shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
          <Check className="h-3 w-3" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
