"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Sheet({ element }: ComponentRenderProps) {
  const { triggerLabel, title, description, content, side, className } =
    element.props as {
      triggerLabel?: string | null;
      title?: string | null;
      description?: string | null;
      content?: string | null;
      side?: "left" | "right" | "top" | "bottom" | null;
      className?: string | null;
    };

  const sideClass =
    side === "left"
      ? "left-0 top-0 h-full w-80"
      : side === "right"
        ? "right-0 top-0 h-full w-80"
        : side === "top"
          ? "left-0 top-0 h-64 w-full"
          : "left-0 bottom-0 h-64 w-full";

  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm">
        {triggerLabel ?? "Open"}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 bg-black/40" />
        <DialogPrimitive.Content
          className={cn("fixed bg-card p-6 shadow-lg", sideClass, className)}
        >
          {title ? (
            <DialogPrimitive.Title className="text-lg font-semibold">
              {title}
            </DialogPrimitive.Title>
          ) : null}
          {description ? (
            <DialogPrimitive.Description className="mt-1 text-sm text-muted-foreground">
              {description}
            </DialogPrimitive.Description>
          ) : null}
          {content ? <div className="mt-4 text-sm">{content}</div> : null}
          <DialogPrimitive.Close className="absolute right-3 top-3 text-muted-foreground">
            <X className="h-4 w-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
