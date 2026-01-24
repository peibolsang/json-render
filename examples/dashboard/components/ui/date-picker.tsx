"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";

export function DatePicker({ element }: ComponentRenderProps) {
  const { bindPath, placeholder, className, disabled } = element.props as {
    bindPath?: string | null;
    placeholder?: string | null;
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
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        className={cn(
          buttonVariants({ variant: "outline" }),
          "w-full justify-start text-left font-normal",
          !selectedDate && "text-muted-foreground",
          className,
        )}
        disabled={!!disabled}
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {selectedDate
          ? format(selectedDate, "PPP")
          : (placeholder ?? "Pick a date")}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Content
        className="z-50 w-auto rounded-md border bg-popover p-3 text-popover-foreground shadow-md"
        align="start"
      >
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
          className="p-2"
        />
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Root>
  );
}
