"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Field({ element, children }: ComponentRenderProps) {
  const { label, description, error, required, className } = element.props as {
    label?: string | null;
    description?: string | null;
    error?: string | null;
    required?: boolean | null;
    className?: string | null;
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <div className="text-sm font-medium">
          {label}
          {required ? <span className="text-destructive"> *</span> : null}
        </div>
      ) : null}
      {children}
      {description ? (
        <p className="text-xs text-muted-foreground">{description}</p>
      ) : null}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
