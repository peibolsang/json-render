"use client";

import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Combobox({ element }: ComponentRenderProps) {
  const { bindPath, options, placeholder, className } = element.props as {
    bindPath?: string | null;
    options?: Array<{ value: string; label: string }> | null;
    placeholder?: string | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | undefined)
      : "";

  const listId = `combobox-${bindPath ?? "local"}`;

  return (
    <div className={cn("w-full", className)}>
      <input
        list={listId}
        value={value ?? ""}
        onChange={(event) => bindPath && set(bindPath, event.target.value)}
        placeholder={placeholder ?? "Select"}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
      <datalist id={listId}>
        {(options ?? []).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </datalist>
    </div>
  );
}
