"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  TREND_DATA_30D,
  TREND_DATA_7D,
  TREND_DATA_90D,
  computeCategoryDistribution,
} from "@/data/mock-data";
import type { Incident } from "@/types";

export function IncidentTrendChart({ title }: { title: string }) {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("7d");

  const data =
    range === "7d"
      ? TREND_DATA_7D
      : range === "30d"
        ? TREND_DATA_30D
        : TREND_DATA_90D;

  return (
    <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-heading text-base font-bold text-[#17212F]">
            {title}
          </h2>
          <p className="text-xs text-[#667085]">
            Sample trend of total, critical, and resolved demo incidents
          </p>
        </div>
        <div
          className="inline-flex rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-0.5 text-xs font-semibold"
          role="group"
          aria-label="Chart time range"
        >
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                range === r
                  ? "bg-white text-[#193B68] shadow-xs"
                  : "text-[#667085] hover:text-[#17212F]"
              }`}
            >
              {r === "7d" ? "7 Days" : r === "30d" ? "30 Days" : "90 Days"}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3678E8" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#3678E8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#159B91" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#159B91" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E7EAF0" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#667085" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#667085" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E7EAF0",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="total"
              name="Total"
              stroke="#3678E8"
              strokeWidth={2}
              fill="url(#totalGrad)"
            />
            <Area
              type="monotone"
              dataKey="resolved"
              name="Resolved"
              stroke="#159B91"
              strokeWidth={2}
              fill="url(#resolvedGrad)"
            />
            <Area
              type="monotone"
              dataKey="critical"
              name="Critical"
              stroke="#DC4545"
              strokeWidth={2}
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function IncidentDistributionChart({
  title,
  incidents,
}: {
  title: string;
  incidents: Incident[];
}) {
  const distribution = computeCategoryDistribution(incidents);

  return (
    <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
      <div className="mb-3">
        <h2 className="font-heading text-base font-bold text-[#17212F]">
          {title}
        </h2>
        <p className="text-xs text-[#667085]">
          Live breakdown across active demo reports
        </p>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={distribution}
              dataKey="count"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={78}
              paddingAngle={3}
            >
              {distribution.map((entry) => (
                <Cell key={entry.category} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E7EAF0",
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
        {distribution.map((item) => (
          <div key={item.category} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate text-[#667085]">{item.category}</span>
            <span className="ml-auto font-semibold text-[#17212F]">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
