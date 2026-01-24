"use client";

import * as React from "react";
import { toast } from "sonner";
import { type ComponentRenderProps } from "@json-render/react";

export function Toast({ element }: ComponentRenderProps) {
  const { message, description, variant } = element.props as {
    message?: string | null;
    description?: string | null;
    variant?: "default" | "success" | "error" | "warning" | null;
  };

  const hasShownRef = React.useRef(false);

  React.useEffect(() => {
    if (hasShownRef.current) return;
    hasShownRef.current = true;

    const text = message ?? "Toast";
    if (variant === "success") {
      toast.success(text, { description });
    } else if (variant === "error") {
      toast.error(text, { description });
    } else if (variant === "warning") {
      toast.warning(text, { description });
    } else {
      toast(text, { description });
    }
  }, [message, description, variant]);

  return null;
}
