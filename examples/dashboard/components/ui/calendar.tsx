"use client";

import * as React from "react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

export function Calendar({ element }: ComponentRenderProps) {
  const { bindPath, className, disabled } = element.props as {
    bindPath?: string | null;
    className?: string | null;
    disabled?: boolean | null;
  };

  const { data, set } = useData();
  const value =
    bindPath && bindPath.length > 0
      ? (getByPath(data, bindPath) as string | undefined)
      : undefined;
  const selectedDate = value ? new Date(value) : undefined;

  return (
    <div className={cn("rounded-md border bg-card p-3", className)}>
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={(next) => {
          if (!bindPath) return;
          if (!next) {
            set(bindPath, "");
            return;
          }
          const iso = next.toISOString().split("T")[0];
          set(bindPath, iso);
        }}
        disabled={disabled ? { before: new Date(0) } : undefined}
        className="p-2"
      />
    </div>
  );
}
