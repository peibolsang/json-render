"use client";

import { type ComponentRenderProps, useData } from "@json-render/react";
import { getByPath } from "@json-render/core";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
  Cell,
} from "recharts";

const CHART_COLORS = [
  "var(--primary)",
  "var(--secondary)",
  "var(--accent)",
  "var(--destructive)",
  "var(--ring)",
];

export function Chart({ element }: ComponentRenderProps) {
  const { data: dataModel } = useData();
  const { type, dataPath, data, height } = element.props as {
    type: "bar" | "line" | "pie" | "area" | "radar";
    dataPath?: string | null;
    data?: Array<{ label: string; value: number }> | null;
    height?: number | null;
  };

  const chartData =
    data && Array.isArray(data)
      ? data
      : dataPath
        ? (getByPath(dataModel, dataPath) as
            | Array<{
                label: string;
                value: number;
              }>
            | undefined)
        : undefined;

  if (!chartData || !Array.isArray(chartData) || chartData.length === 0) {
    return <div className="text-sm text-muted-foreground">No chart data</div>;
  }

  const heightValue = Math.max(height ?? 360, 200);

  if (type === "line") {
    return (
      <div className="w-full">
        <ResponsiveContainer width="100%" height={heightValue}>
          <LineChart
            data={chartData}
            margin={{ top: 16, right: 24, left: 8, bottom: 24 }}
          >
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickMargin={12} />
            <YAxis domain={["dataMin", "dataMax"]} tickMargin={12} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--primary)"
              strokeWidth={4}
              dot={{ r: 5, strokeWidth: 2, fill: "var(--primary)" }}
            >
              <LabelList dataKey="value" position="top" />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "bar") {
    return (
      <div className="w-full">
        <ResponsiveContainer width="100%" height={heightValue}>
          <BarChart
            data={chartData}
            margin={{ top: 16, right: 24, left: 8, bottom: 24 }}
          >
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickMargin={12} />
            <YAxis tickMargin={12} />
            <Tooltip />
            <Bar dataKey="value" fill="var(--primary)" radius={[6, 6, 0, 0]}>
              <LabelList dataKey="value" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "area") {
    return (
      <div className="w-full">
        <ResponsiveContainer width="100%" height={heightValue}>
          <AreaChart
            data={chartData}
            margin={{ top: 16, right: 24, left: 8, bottom: 24 }}
          >
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--primary)"
                  stopOpacity={0.6}
                />
                <stop
                  offset="95%"
                  stopColor="var(--primary)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="label" tickMargin={12} />
            <YAxis tickMargin={12} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--primary)"
              strokeWidth={3}
              fill="url(#areaFill)"
            >
              <LabelList dataKey="value" position="top" />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "pie") {
    return (
      <div className="w-full">
        <ResponsiveContainer width="100%" height={heightValue}>
          <PieChart>
            <Tooltip />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              outerRadius={heightValue / 3}
              label
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "radar") {
    return (
      <div className="w-full">
        <ResponsiveContainer width="100%" height={heightValue}>
          <RadarChart data={chartData} outerRadius="75%">
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="label" />
            <PolarRadiusAxis />
            <Radar
              name="Value"
              dataKey="value"
              stroke="var(--primary)"
              fill="var(--primary)"
              fillOpacity={0.4}
            />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}
