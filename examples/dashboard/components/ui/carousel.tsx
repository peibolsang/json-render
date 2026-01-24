"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Carousel({ element }: ComponentRenderProps) {
  const { items, className } = element.props as {
    items?: Array<{
      title: string;
      description?: string | null;
      imageUrl?: string | null;
    }> | null;
    className?: string | null;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={cn("flex w-full gap-4 overflow-x-auto pb-2", className)}>
      {items.map((item, index) => (
        <div
          key={`${item.title}-${index}`}
          className="min-w-[220px] rounded-lg border bg-card p-4 shadow-sm"
        >
          {item.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.imageUrl}
              alt={item.title}
              className="mb-3 h-32 w-full rounded-md object-cover"
            />
          ) : null}
          <div className="text-sm font-semibold">{item.title}</div>
          {item.description ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {item.description}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
