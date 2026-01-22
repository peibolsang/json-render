"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { useData } from "@json-render/react";
import { getByPath } from "@json-render/core";

export function Chart({ element }: ComponentRenderProps) {
  const { type, dataPath, data } = element.props as {
    type?: string | null;
    dataPath?: string | null;
    data?: Array<{ label: string; value: number }> | null;
  };
  const { data: dataModel } = useData();
  const chartData =
    data && Array.isArray(data)
      ? data
      : dataPath
        ? (getByPath(dataModel, dataPath) as
            | Array<{ label: string; value: number }>
            | undefined)
        : undefined;

  if (!chartData || !Array.isArray(chartData)) {
    return <div style={{ padding: 20, color: "var(--muted)" }}>No data</div>;
  }

  const values = chartData.map((d) => d.value);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);
  const chartType = type || "bar";

  if (chartType === "radar") {
    const size = 320;
    const center = size / 2;
    const radius = 120;
    const steps = 4;
    const points = chartData.map((d, i) => {
      const angle = (2 * Math.PI * i) / chartData.length - Math.PI / 2;
      const valueRatio = maxValue ? d.value / maxValue : 0;
      const r = radius * valueRatio;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      return `${x},${y}`;
    });

    return (
      <div>
        <svg viewBox={`0 0 ${size} ${size}`} width="100%" height={320}>
          {Array.from({ length: steps }).map((_, idx) => {
            const r = radius * ((idx + 1) / steps);
            const ringPoints = chartData.map((_, i) => {
              const angle = (2 * Math.PI * i) / chartData.length - Math.PI / 2;
              const x = center + r * Math.cos(angle);
              const y = center + r * Math.sin(angle);
              return `${x},${y}`;
            });
            return (
              <polygon
                key={idx}
                points={ringPoints.join(" ")}
                fill="none"
                stroke="var(--border)"
                strokeWidth={2}
              />
            );
          })}
          {chartData.map((_, i) => {
            const angle = (2 * Math.PI * i) / chartData.length - Math.PI / 2;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="var(--border)"
                strokeWidth={2}
              />
            );
          })}
          <polygon
            points={points.join(" ")}
            fill="var(--bright-sky)"
            fillOpacity={0.25}
            stroke="var(--trusted-blue)"
            strokeWidth={4}
          />
          {chartData.map((d, i) => {
            const angle = (2 * Math.PI * i) / chartData.length - Math.PI / 2;
            const x = center + (radius + 12) * Math.cos(angle);
            const y = center + (radius + 12) * Math.sin(angle);
            const anchor =
              x < center - 2 ? "end" : x > center + 2 ? "start" : "middle";
            return (
              <text
                key={`${d.label}-${i}`}
                x={x}
                y={y}
                fill="var(--muted)"
                fontSize={14}
                textAnchor={anchor}
                dominantBaseline="middle"
              >
                {d.label}
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (chartType === "line" || chartType === "area") {
    const width = 1200;
    const height = 280;
    const padding = 36;
    const range = Math.max(maxValue - minValue, 1);
    const points = chartData.map((d, i) => {
      const x =
        padding +
        (i / Math.max(chartData.length - 1, 1)) * (width - padding * 2);
      const y =
        height -
        padding -
        ((d.value - minValue) / range) * (height - padding * 2);
      return { x, y };
    });

    return (
      <div>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          height={height}
          style={{ display: "block" }}
        >
          {chartType === "area" && (
            <polygon
              points={[
                `${padding},${height - padding}`,
                ...points.map((p) => `${p.x},${p.y}`),
                `${width - padding},${height - padding}`,
              ].join(" ")}
              fill="var(--bright-sky)"
              fillOpacity={0.25}
              stroke="none"
            />
          )}
          <polyline
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="var(--trusted-blue)"
            strokeWidth={4}
          />
          {points.map((p, i) => (
            <g key={i}>
              <circle
                cx={p.x}
                cy={p.y}
                r={6}
                fill="var(--trusted-blue)"
                stroke="#ffffff"
                strokeWidth={2}
              />
              <text
                x={p.x}
                y={Math.max(p.y - 12, 14)}
                fill="var(--foreground)"
                fontSize={14}
                textAnchor="middle"
              >
                {chartData[i]?.value?.toFixed?.(2) ?? chartData[i]?.value}
              </text>
            </g>
          ))}
          {points.map((p, i) => (
            <text
              key={`${chartData[i]?.label}-axis`}
              x={p.x}
              y={height - 6}
              fill="var(--muted)"
              fontSize={14}
              textAnchor="middle"
            >
              {chartData[i]?.label}
            </text>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120 }}
      >
        {chartData.map((d, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${(d.value / maxValue) * 100}%`,
                background: "var(--foreground)",
                borderRadius: "4px 4px 0 0",
                minHeight: 4,
              }}
            />
            <span style={{ fontSize: 12, color: "var(--muted)" }}>
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
