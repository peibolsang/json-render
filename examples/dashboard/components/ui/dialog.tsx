"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Dialog({ element }: ComponentRenderProps) {
  const { triggerLabel, title, description, content, className } =
    element.props as {
      triggerLabel?: string | null;
      title?: string | null;
      description?: string | null;
      content?: string | null;
      className?: string | null;
    };

  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm">
        {triggerLabel ?? "Open"}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 bg-black/40" />
        <DialogPrimitive.Content
          className={cn(
            "fixed left-1/2 top-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-card p-6 shadow-lg",
            className,
          )}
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
