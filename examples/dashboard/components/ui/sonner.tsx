"use client";

import { Toaster } from "sonner";
import { type ComponentRenderProps } from "@json-render/react";

export function Sonner({ element }: ComponentRenderProps) {
  const { position, richColors, expand } = element.props as {
    position?:
      | "top-left"
      | "top-right"
      | "bottom-left"
      | "bottom-right"
      | "top-center"
      | "bottom-center"
      | null;
    richColors?: boolean | null;
    expand?: boolean | null;
  };

  return (
    <Toaster
      position={position ?? "top-right"}
      richColors={richColors ?? true}
      expand={expand ?? false}
    />
  );
}
