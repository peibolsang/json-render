"use client";

import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import { cn } from "@/lib/utils";

export function DataTable({ element }: ComponentRenderProps) {
  const { dataPath, data, columns, pageSize, pagePath, className } =
    element.props as {
      dataPath?: string | null;
      data?: Array<Record<string, unknown>> | null;
      columns: Array<{ key: string; label: string; format?: string | null }>;
      pageSize?: number | null;
      pagePath?: string | null;
      className?: string | null;
    };

  const { data: dataModel, set } = useData();
  const tableData =
    data && Array.isArray(data)
      ? data
      : dataPath
        ? (getByPath(dataModel, dataPath) as
            | Array<Record<string, unknown>>
            | undefined)
        : undefined;

  if (!tableData || !Array.isArray(tableData)) {
    return <div className="text-sm text-muted-foreground">No data</div>;
  }

  const page =
    pagePath && pagePath.length > 0
      ? ((getByPath(dataModel, pagePath) as number | undefined) ?? 1)
      : 1;
  const size = Math.max(pageSize ?? tableData.length, 1);
  const totalPages = Math.max(Math.ceil(tableData.length / size), 1);
  const start = (page - 1) * size;
  const paged = tableData.slice(start, start + size);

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
    return String(value);
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="w-full overflow-auto rounded-md border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-3 py-2 text-left text-xs font-semibold"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((row, i) => (
              <tr key={i} className="border-t">
                {columns.map((col) => (
                  <td key={col.key} className="px-3 py-2">
                    {formatCell(row[col.key], col.format)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 ? (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              className="rounded border px-2 py-1"
              onClick={() => pagePath && set(pagePath, Math.max(page - 1, 1))}
            >
              Prev
            </button>
            <button
              className="rounded border px-2 py-1"
              onClick={() =>
                pagePath && set(pagePath, Math.min(page + 1, totalPages))
              }
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
