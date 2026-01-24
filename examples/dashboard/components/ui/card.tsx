"use client";

import * as React from "react";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Card({ element, children }: ComponentRenderProps) {
  const { className } = element.props as React.HTMLAttributes<HTMLDivElement>;

  return (
    <div
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ element, children }: ComponentRenderProps) {
  const { className } = element.props as React.HTMLAttributes<HTMLDivElement>;

  return (
    <div className={cn("flex flex-col space-y-1.5 p-6", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ element, children }: ComponentRenderProps) {
  const { className, text } =
    element.props as React.HTMLAttributes<HTMLHeadingElement> & {
      text?: string | null;
    };

  return (
    <h3
      className={cn(
        "text-2xl font-semibold leading-none tracking-tight",
        className,
      )}
    >
      {children ?? text}
    </h3>
  );
}

export function CardDescription({ element, children }: ComponentRenderProps) {
  const { className, text, content } =
    element.props as React.HTMLAttributes<HTMLParagraphElement> & {
      text?: string | null;
      content?: string | null;
    };

  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {children ?? text ?? content}
    </p>
  );
}

export function CardContent({ element, children }: ComponentRenderProps) {
  const { className } = element.props as React.HTMLAttributes<HTMLDivElement>;

  return <div className={cn("p-6 pt-0", className)}>{children}</div>;
}

export function CardFooter({ element, children }: ComponentRenderProps) {
  const { className } = element.props as React.HTMLAttributes<HTMLDivElement>;

  return (
    <div className={cn("flex items-center p-6 pt-0", className)}>
      {children}
    </div>
  );
}
