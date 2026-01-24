"use client";

import * as React from "react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Input({ element }: ComponentRenderProps) {
  const {
    bindPath,
    type,
    placeholder,
    disabled,
    className,
    value,
    defaultValue,
  } = element.props as {
    bindPath?: string | null;
    type?: string | null;
    placeholder?: string | null;
    disabled?: boolean | null;
    className?: string | null;
    value?: string | null;
    defaultValue?: string | null;
  };

  const { data, set } = useData();
  const [localValue, setLocalValue] = React.useState(
    value ?? defaultValue ?? "",
  );
  const boundValue =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | undefined)
      : undefined;
  const resolvedValue = boundValue ?? localValue;

  return (
    <input
      type={type ?? "text"}
      value={resolvedValue}
      defaultValue={undefined}
      onChange={(event) => {
        if (bindPath) {
          set(bindPath, event.target.value);
        } else {
          setLocalValue(event.target.value);
        }
      }}
      placeholder={placeholder ?? ""}
      disabled={!!disabled}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    />
  );
}
