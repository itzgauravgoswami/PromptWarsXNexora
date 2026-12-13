"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import {
  Activity,
  AlertOctagon,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  INCIDENT_CATEGORIES,
  INCIDENT_STATUSES,
  URGENCY_LEVELS,
} from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import { AppShell } from "@/components/layout/AppShell";
import {
  IncidentDistributionChart,
  IncidentTrendChart,
} from "@/components/charts/DashboardCharts";
import {
  CategoryBadge,
  DemoBadge,
  StatusBadge,
  UrgencyBadge,
} from "@/components/ui/badges";
import { EmptyState } from "@/components/ui/empty-state";

const PAGE_SIZE = 6;

export function DashboardClient() {
  const { t, incidents, resources, notifications, preferences } =
    useLifeBridge();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [urgencyFilter, setUrgencyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortField, setSortField] = useState<"reportedAt" | "urgency">(
    "reportedAt"
  );
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [todayLabel, setTodayLabel] = useState("Live Demo Session");

  useEffect(() => {
    Promise.resolve().then(() => {
      setTodayLabel(format(new Date(), "EEEE, dd MMM yyyy"));
    });
  }, []);

  const stats = useMemo(() => {
    const criticalCount = incidents.filter(
      (i) => i.urgency === "Critical" && i.status !== "Resolved"
    ).length;
    const activePlans = incidents.filter(
      (i) => i.status === "In Progress" || i.status === "Action Required"
    ).length;
    const availableRes = resources.filter(
      (r) => r.availability === "Available"
    ).length;

    return {
      total: incidents.length,
      critical: criticalCount,
      activePlans,
      availableRes,
    };
  }, [incidents, resources]);

  const filteredIncidents = useMemo(() => {
    const urgencyRank: Record<string, number> = {
      Critical: 5,
      High: 4,
      Medium: 3,
      Low: 2,
      Unknown: 1,
    };

    const q = search.trim().toLowerCase();
    const list = incidents.filter((inc) => {
      const matchesQ =
        !q ||
        inc.title.toLowerCase().includes(q) ||
        inc.id.toLowerCase().includes(q) ||
        inc.location.label.toLowerCase().includes(q);
      const matchesCat =
        categoryFilter === "All" || inc.category === categoryFilter;
      const matchesUrg =
        urgencyFilter === "All" || inc.urgency === urgencyFilter;
      const matchesStat =
        statusFilter === "All" || inc.status === statusFilter;
      return matchesQ && matchesCat && matchesUrg && matchesStat;
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "reportedAt") {
        cmp =
          new Date(a.reportedAt).getTime() - new Date(b.reportedAt).getTime();
      } else {
        cmp = (urgencyRank[a.urgency] ?? 0) - (urgencyRank[b.urgency] ?? 0);
      }
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [
    incidents,
    search,
    categoryFilter,
    urgencyFilter,
    statusFilter,
    sortField,
    sortAsc,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredIncidents.length / PAGE_SIZE));
  const paginated = filteredIncidents.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const statCards = [
    {
      label: t.dashboard.totalIncidents,
      value: String(stats.total).padStart(2, "0"),
      trend: "+12% demo activity",
      note: "Across 7 crisis categories",
      icon: Activity,
      color: "text-[#3678E8] bg-blue-50",
    },
    {
      label: t.dashboard.criticalIncidents,
      value: String(stats.critical).padStart(2, "0"),
      trend: "Immediate triage",
      note: "Requires urgent review",
      icon: AlertOctagon,
      color: "text-[#DC4545] bg-red-50",
    },
    {
      label: t.dashboard.activePlans,
      value: String(stats.activePlans).padStart(2, "0"),
      trend: "Coordinating",
      note: "Action Required or In Progress",
      icon: ShieldAlert,
      color: "text-[#E78A36] bg-orange-50",
    },
    {
      label: t.dashboard.availableResources,
      value: String(stats.availableRes).padStart(2, "0"),
      trend: "Fictional directory",
      note: "Ready demo support hubs",
      icon: Users,
      color: "text-[#159B91] bg-teal-50",
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Top Greeting & Action */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#667085]">
              <span>{t.dashboard.welcome}</span>
              <span>•</span>
              <span>{todayLabel}</span>
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.dashboard.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              {t.dashboard.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/report"
              className="inline-flex items-center gap-2 rounded-xl bg-[#193B68] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#132E52] transition-colors"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.dashboard.reportNew}</span>
            </Link>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#667085]">
                    {card.label}
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.color}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-3 font-heading text-3xl font-bold text-[#17212F]">
                  {card.value}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 font-medium text-[#159B91]">
                    <TrendingUp className="h-3 w-3" />
                    {card.trend}
                  </span>
                  <span className="text-[#667085]">{card.note}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts + Live Overview */}
        <div className="grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <IncidentTrendChart title={t.dashboard.trendTitle} />
              </div>
              <div className="md:col-span-5">
                <IncidentDistributionChart
                  title={t.dashboard.distributionTitle}
                  incidents={incidents}
                />
              </div>
            </div>

            {/* Recent Incidents Table */}
            <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-base font-bold text-[#17212F]">
                    {t.dashboard.recentIncidents}
                  </h2>
                  <DemoBadge label="SAMPLE DATA" />
                </div>
                <Link
                  href="/incidents"
                  className="text-xs font-semibold text-[#3678E8] hover:underline"
                >
                  Open Full Incident Console →
                </Link>
              </div>

              {/* Filters */}
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by title, ID, city..."
                  aria-label="Filter recent incidents"
                  className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs text-[#17212F] focus:border-[#3678E8] focus:bg-white focus:outline-none"
                />
                <select
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by category"
                  className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs text-[#17212F]"
                >
                  <option value="All">All Categories</option>
                  {INCIDENT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={urgencyFilter}
                  onChange={(e) => {
                    setUrgencyFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by urgency"
                  className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs text-[#17212F]"
                >
                  <option value="All">All Urgencies</option>
                  {URGENCY_LEVELS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter by status"
                  className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs text-[#17212F]"
                >
                  <option value="All">All Statuses</option>
                  {INCIDENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Table */}
              {paginated.length === 0 ? (
                <EmptyState
                  title={t.common.noResults}
                  description="Try clearing search filters or submitting a new crisis report."
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E7EAF0] text-[#667085]">
                        <th className="py-2.5 pr-3 font-semibold">ID</th>
                        <th className="py-2.5 pr-3 font-semibold">Incident</th>
                        <th className="py-2.5 pr-3 font-semibold">Category</th>
                        <th className="py-2.5 pr-3 font-semibold">Location</th>
                        <th className="py-2.5 pr-3 font-semibold">
                          <button
                            type="button"
                            onClick={() => {
                              if (sortField === "urgency") {
                                setSortAsc((s) => !s);
                              } else {
                                setSortField("urgency");
                                setSortAsc(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 hover:text-[#17212F]"
                          >
                            <span>Urgency</span>
                            <ArrowUpDown className="h-3 w-3" />
                          </button>
                        </th>
                        <th className="py-2.5 pr-3 font-semibold">
                          <button
                            type="button"
                            onClick={() => {
                              if (sortField === "reportedAt") {
                                setSortAsc((s) => !s);
                              } else {
                                setSortField("reportedAt");
                                setSortAsc(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 hover:text-[#17212F]"
                          >
                            <span>Reported</span>
                            <ArrowUpDown className="h-3 w-3" />
                          </button>
                        </th>
                        <th className="py-2.5 pr-3 font-semibold">Status</th>
                        <th className="py-2.5 text-right font-semibold">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7EAF0]">
                      {paginated.map((inc) => (
                        <tr
                          key={inc.id}
                          className={`hover:bg-[#F7F8FA]/80 ${
                            preferences.compactTables ? "h-10" : "h-12"
                          }`}
                        >
                          <td className="py-2 pr-3 font-mono font-semibold text-[#193B68] whitespace-nowrap">
                            {inc.id}
                          </td>
                          <td className="py-2 pr-3 font-medium text-[#17212F] max-w-[200px] truncate">
                            {inc.title}
                          </td>
                          <td className="py-2 pr-3 whitespace-nowrap">
                            <CategoryBadge category={inc.category} />
                          </td>
                          <td className="py-2 pr-3 text-[#667085] max-w-[140px] truncate">
                            {inc.location.city}
                          </td>
                          <td className="py-2 pr-3 whitespace-nowrap">
                            <UrgencyBadge urgency={inc.urgency} />
                          </td>
                          <td className="py-2 pr-3 text-[#667085] whitespace-nowrap">
                            {format(new Date(inc.reportedAt), "dd MMM, HH:mm")}
                          </td>
                          <td className="py-2 pr-3 whitespace-nowrap">
                            <StatusBadge status={inc.status} />
                          </td>
                          <td className="py-2 text-right whitespace-nowrap">
                            <Link
                              href={`/analyze/${inc.id}`}
                              className="rounded-lg border border-[#E7EAF0] bg-white px-2.5 py-1 font-semibold text-[#193B68] hover:bg-[#F7F8FA]"
                            >
                              {t.common.view}
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-[#E7EAF0] pt-3 text-xs text-[#667085]">
                <span>
                  Showing {paginated.length} of {filteredIncidents.length}{" "}
                  incidents
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="rounded-lg border border-[#E7EAF0] p-1.5 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2 font-medium text-[#17212F]">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    aria-label="Next page"
                    className="rounded-lg border border-[#E7EAF0] p-1.5 disabled:opacity-40"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Panel: Live Response Overview */}
          <aside className="xl:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-bold text-[#17212F]">
                  {t.dashboard.liveOverview}
                </h2>
                <DemoBadge label="DEMO FEED" />
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Critical Alerts
                </p>
                {incidents
                  .filter((i) => i.urgency === "Critical")
                  .slice(0, 3)
                  .map((inc) => (
                    <Link
                      key={inc.id}
                      href={`/analyze/${inc.id}`}
                      className="block rounded-xl border border-red-200/80 bg-red-50/40 p-3 hover:bg-red-50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#B42318]">
                          {inc.id}
                        </span>
                        <UrgencyBadge urgency={inc.urgency} />
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#17212F] line-clamp-1">
                        {inc.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#667085]">
                        {inc.location.label}
                      </p>
                    </Link>
                  ))}
              </div>

              <div className="space-y-2.5 border-t border-[#E7EAF0] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Recent Status Updates
                </p>
                {notifications.slice(0, 4).map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-2.5"
                  >
                    <p className="text-xs font-semibold text-[#17212F]">
                      {n.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#667085] line-clamp-2">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#E7EAF0] pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                    Available Support Resources
                  </p>
                  <Link
                    href="/resources"
                    className="text-[11px] font-semibold text-[#3678E8] hover:underline"
                  >
                    View all
                  </Link>
                </div>
                {resources
                  .filter((r) => r.availability === "Available")
                  .slice(0, 3)
                  .map((res) => (
                    <div
                      key={res.id}
                      className="rounded-xl border border-[#E7EAF0] bg-white p-2.5"
                    >
                      <p className="text-xs font-semibold text-[#17212F]">
                        {res.name}
                      </p>
                      <p className="text-[11px] text-[#667085]">
                        {res.category} • {res.city} (Fictional Demo)
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
