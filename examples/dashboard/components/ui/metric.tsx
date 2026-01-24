"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function Metric({ element }: ComponentRenderProps) {
  const { label, valuePath, value, format, trend, trendValue, className } =
    element.props as {
      label: string;
      valuePath?: string | null;
      value?: string | number | null;
      format?: string | null;
      trend?: string | null;
      trendValue?: string | null;
      className?: string | null;
    };

  const { data } = useData();
  const rawValue =
    value !== undefined && value !== null
      ? value
      : valuePath
        ? getByPath(data, valuePath)
        : undefined;

  let displayValue = String(rawValue ?? "-");
  if (format === "currency" && typeof rawValue === "number") {
    displayValue = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(rawValue);
  } else if (format === "percent" && typeof rawValue === "number") {
    displayValue = new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 1,
    }).format(rawValue);
  } else if (format === "number" && typeof rawValue === "number") {
    displayValue = new Intl.NumberFormat("en-US").format(rawValue);
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-3xl font-semibold">{displayValue}</span>
      {(trend || trendValue) && (
        <span
          className={
            trend === "up"
              ? "text-sm text-emerald-500"
              : trend === "down"
                ? "text-sm text-red-500"
                : "text-sm text-muted-foreground"
          }
        >
          {trend === "up" ? "+" : trend === "down" ? "-" : ""}
          {trendValue}
        </span>
      )}
    </div>
  );
}
