"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { badgeVariants } from "./badge";

export function Table({ element }: ComponentRenderProps) {
  const { caption, title, dataPath, data, columns } = element.props as {
    caption?: string | null;
    title?: string | null;
    dataPath?: string | null;
    data?: Array<Record<string, unknown>> | null;
    columns: Array<{ key: string; label: string; format?: string | null }>;
  };

  const { data: dataModel } = useData();
  const tableData =
    data && Array.isArray(data)
      ? data
      : dataPath
        ? (getByPath(dataModel, dataPath) as
            | Array<Record<string, unknown>>
            | undefined)
        : undefined;

  if (!tableData || !Array.isArray(tableData)) {
    return <div style={{ padding: 20, color: "var(--muted)" }}>No data</div>;
  }

  const formatCell = (value: unknown, format?: string | null) => {
    if (value === null || value === undefined) return "-";
    if (format === "currency" && typeof value === "number") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);
    }
    if (format === "date" && typeof value === "string") {
      return new Date(value).toLocaleDateString();
    }
    if (format === "badge") {
      return (
        <span className={badgeVariants({ variant: "secondary" })}>
          {String(value)}
        </span>
      );
    }
    return String(value);
  };

  return (
    <div className="w-full overflow-auto">
      <table className="w-full caption-bottom text-sm">
        {(caption || title) && (
          <caption className="mt-4 text-sm text-muted-foreground">
            {caption ?? title}
          </caption>
        )}
        <thead className="[&_tr]:border-b">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="h-12 px-4 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {tableData.map((row, i) => (
            <tr key={i} className="border-b">
              {columns.map((col) => (
                <td key={col.key} className="p-4 align-middle">
                  {formatCell(row[col.key], col.format)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
