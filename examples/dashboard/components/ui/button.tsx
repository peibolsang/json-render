"use client";

import React from "react";
import { type ComponentRenderProps } from "@json-render/react";

export function Button({ element, onAction, loading }: ComponentRenderProps) {
  const { label, variant, action, disabled, message } = element.props as {
    label: string;
    variant?: string | null;
    action: string | { name: string; params?: Record<string, unknown> | null };
    disabled?: boolean | null;
    message?: string | null;
  };

  const resolvedAction = typeof action === "string" ? { name: action } : action;
  const actionWithParams =
    resolvedAction?.name === "show_alert" &&
    !resolvedAction?.params?.message &&
    message
      ? {
          ...resolvedAction,
          params: { ...(resolvedAction.params ?? {}), message },
        }
      : resolvedAction;

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: "var(--trusted-blue)",
      color: "#ffffff",
      border: "none",
    },
    secondary: {
      background: "transparent",
      color: "var(--foreground)",
      border: "1px solid var(--border)",
    },
    danger: {
      background: "var(--creative-coral)",
      color: "#fff",
      border: "none",
    },
    ghost: { background: "transparent", color: "var(--muted)", border: "none" },
  };

  return (
    <button
      onClick={() =>
        !disabled && actionWithParams && onAction?.(actionWithParams)
      }
      disabled={!!disabled || loading}
      style={{
        padding: "8px 16px",
        borderRadius: "var(--radius)",
        fontSize: 14,
        fontWeight: 500,
        opacity: disabled ? 0.5 : 1,
        ...variants[variant || "primary"],
      }}
    >
      {loading ? "Loading..." : label}
    </button>
  );
}
