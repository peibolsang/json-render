"use client";

import * as React from "react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Textarea({ element }: ComponentRenderProps) {
  const { bindPath, placeholder, rows, className } = element.props as {
    bindPath?: string | null;
    placeholder?: string | null;
    rows?: number | null;
    className?: string | null;
  };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | undefined)
      : "";

  return (
    <textarea
      value={value ?? ""}
      onChange={(event) => bindPath && set(bindPath, event.target.value)}
      placeholder={placeholder ?? ""}
      rows={rows ?? 4}
      className={cn(
        "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    />
  );
}
