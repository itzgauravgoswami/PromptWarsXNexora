"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Download, FileText, Printer } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { URGENCY_STYLES } from "@/config/constants";
import { CATEGORY_COLORS } from "@/data/mock-data";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import {
  downloadTextFile,
  formatReportAsText,
  formatReportsAsCsv,
} from "@/lib/export-utils";
import { AppShell } from "@/components/layout/AppShell";
import { CategoryBadge, DemoBadge, UrgencyBadge } from "@/components/ui/badges";
import { EmptyState } from "@/components/ui/empty-state";

export function ReportsClient() {
  const { t, reports, incidents } = useLifeBridge();
  const [dateFilter, setDateFilter] = useState("");

  const filteredReports = useMemo(() => {
    if (!dateFilter) return reports;
    return reports.filter((r) => r.generatedAt.startsWith(dateFilter));
  }, [reports, dateFilter]);

  const categoryData = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of filteredReports) {
      map.set(r.category, (map.get(r.category) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([category, count]) => ({
      category,
      count,
      fill: CATEGORY_COLORS[category] ?? "#3678E8",
    }));
  }, [filteredReports]);

  const urgencyData = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of filteredReports) {
      map.set(r.urgency, (map.get(r.urgency) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([urgency, count]) => ({
      urgency,
      count,
      fill:
        URGENCY_STYLES[urgency as keyof typeof URGENCY_STYLES]?.hex ?? "#667085",
    }));
  }, [filteredReports]);

  const resolvedCount = incidents.filter((i) => i.status === "Resolved").length;
  const resolutionRate =
    incidents.length > 0
      ? Math.round((resolvedCount / incidents.length) * 100)
      : 0;

  const handleDownloadCsv = () => {
    downloadTextFile(
      "lifebridge-reports.csv",
      formatReportsAsCsv(filteredReports),
      "text/csv;charset=utf-8"
    );
    toast.success("CSV exported from current reports state.");
  };

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.reports.title },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.reports.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">{t.reports.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 no-print">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter reports by date"
              className="rounded-xl border border-[#E7EAF0] bg-white px-3 py-2 text-xs"
            />
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.common.downloadCsv}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17212F]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{t.common.print}</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">
              {t.reports.totalReports}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#17212F]">
              {filteredReports.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">
              Resolved Incidents (Demo)
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#249B73]">
              {resolvedCount} / {incidents.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-[#667085]">
              Resolution Rate
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-[#193B68]">
              {resolutionRate}%
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
            <h2 className="font-heading text-base font-bold text-[#17212F] mb-3">
              Reports by Category
            </h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7EAF0" />
                  <XAxis
                    dataKey="category"
                    tick={{ fontSize: 11, fill: "#667085" }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: "#667085" }}
                  />
                  <Tooltip />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.category} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs">
            <h2 className="font-heading text-base font-bold text-[#17212F] mb-3">
              Urgency Distribution
            </h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={urgencyData}
                    dataKey="count"
                    nameKey="urgency"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {urgencyData.map((entry) => (
                      <Cell key={entry.urgency} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Saved Reports List */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-[#17212F]">
              Saved Structured Reports
            </h2>
            <DemoBadge label="EXPORTABLE" />
          </div>

          {filteredReports.length === 0 ? (
            <EmptyState
              title="No saved reports match the selected date"
              description="Clear the date filter or save a structured report from an AI analysis page."
            />
          ) : (
            <div className="space-y-3">
              {filteredReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#193B68]">
                        {rep.id}
                      </span>
                      <CategoryBadge category={rep.category} />
                      <UrgencyBadge urgency={rep.urgency} />
                    </div>
                    <h3 className="font-heading text-sm font-bold text-[#17212F]">
                      {rep.title}
                    </h3>
                    <p className="text-xs text-[#667085] line-clamp-2">
                      {rep.summary}
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      {rep.location} • Saved{" "}
                      {format(new Date(rep.savedAt), "dd MMM yyyy, HH:mm")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 no-print">
                    <button
                      type="button"
                      onClick={() => {
                        downloadTextFile(
                          `${rep.id}.txt`,
                          formatReportAsText(rep)
                        );
                        toast.success(`Downloaded ${rep.id}.txt`);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E7EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>TXT</span>
                    </button>
                    <Link
                      href={`/analyze/${rep.incidentId}`}
                      className="rounded-xl bg-[#193B68] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Open Analysis
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
