"use client";

import * as React from "react";
import { type ComponentRenderProps } from "@json-render/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg+div]:translate-y-[-3px] [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/50 text-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ element, children }: ComponentRenderProps) {
  const { variant, className } = element.props as AlertProps;

  return (
    <div className={cn(alertVariants({ variant }), className)}>{children}</div>
  );
}

export function AlertTitle({ element, children }: ComponentRenderProps) {
  const { className, text } =
    element.props as React.HTMLAttributes<HTMLHeadingElement> & {
      text?: string | null;
    };

  return (
    <h5
      className={cn("mb-1 font-medium leading-none tracking-tight", className)}
    >
      {children ?? text}
    </h5>
  );
}

export function AlertDescription({ element, children }: ComponentRenderProps) {
  const { className, text, content } =
    element.props as React.HTMLAttributes<HTMLParagraphElement> & {
      text?: string | null;
      content?: string | null;
    };

  return (
    <div className={cn("text-sm [&_p]:leading-relaxed", className)}>
      {children ?? text ?? content}
    </div>
  );
}

export { alertVariants };
