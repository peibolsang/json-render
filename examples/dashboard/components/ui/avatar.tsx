"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Avatar({ element }: ComponentRenderProps) {
  const { src, alt, fallback, size, shape, className } = element.props as {
    src?: string | null;
    alt?: string | null;
    fallback?: string | null;
    size?: number | null;
    shape?: "circle" | "square" | null;
    className?: string | null;
  };

  const dimension = size ?? 40;
  const radius = shape === "square" ? "rounded-md" : "rounded-full";

  return (
    <div
      className={cn(
        "flex items-center justify-center overflow-hidden bg-muted text-sm font-medium text-muted-foreground",
        radius,
        className,
      )}
      style={{ width: dimension, height: dimension }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? "avatar"}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{fallback ?? "?"}</span>
      )}
    </div>
  );
}
