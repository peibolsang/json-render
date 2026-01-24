"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { useData } from "@json-render/react";
import { getByPath } from "@json-render/core";

export function List({ element, children }: ComponentRenderProps) {
  const { dataPath, data, emptyMessage, className } = element.props as {
    dataPath?: string | null;
    data?: Array<unknown> | null;
    emptyMessage?: string | null;
    className?: string | null;
  };
  const { data: dataModel } = useData();
  const listData =
    data && Array.isArray(data)
      ? data
      : dataPath
        ? (getByPath(dataModel, dataPath) as Array<unknown> | undefined)
        : undefined;

  if (!listData || !Array.isArray(listData) || listData.length === 0) {
    return (
      <div className="text-sm text-muted-foreground">
        {emptyMessage ?? "No items"}
      </div>
    );
  }

  if (children) {
    return <div className={className ?? undefined}>{children}</div>;
  }

  return (
    <ul className={className ?? "list-disc space-y-2 pl-5"}>
      {listData.map((item, index) => (
        <li key={index} className="text-sm">
          {String(item)}
        </li>
      ))}
    </ul>
  );
}
