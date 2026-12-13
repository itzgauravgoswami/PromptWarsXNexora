"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FilePlus2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  INCIDENT_CATEGORIES,
  INCIDENT_STATUSES,
  URGENCY_LEVELS,
} from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import type { IncidentStatus, UrgencyLevel } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import {
  CategoryBadge,
  StatusBadge,
  UrgencyBadge,
} from "@/components/ui/badges";
import { EmptyState } from "@/components/ui/empty-state";

const PAGE_SIZE = 8;

export function IncidentsListClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const {
    t,
    incidents,
    updateIncidentStatus,
    updateIncidentUrgency,
  } = useLifeBridge();

  const [search, setSearch] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [urgencyFilter, setUrgencyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "urgency">("newest");
  const [page, setPage] = useState(1);

  const [pendingUrgency, setPendingUrgency] = useState<{
    id: string;
    title: string;
    nextUrgency: UrgencyLevel;
  } | null>(null);

  useEffect(() => {
    if (!pendingUrgency) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPendingUrgency(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingUrgency]);

  const filtered = useMemo(() => {
    const rank: Record<UrgencyLevel, number> = {
      Critical: 5,
      High: 4,
      Medium: 3,
      Low: 2,
      Unknown: 1,
    };
    const q = search.trim().toLowerCase();

    const list = incidents.filter((inc) => {
      const matchQ =
        !q ||
        inc.title.toLowerCase().includes(q) ||
        inc.id.toLowerCase().includes(q) ||
        inc.description.toLowerCase().includes(q) ||
        inc.location.label.toLowerCase().includes(q);
      const matchCat =
        categoryFilter === "All" || inc.category === categoryFilter;
      const matchUrg = urgencyFilter === "All" || inc.urgency === urgencyFilter;
      const matchStat = statusFilter === "All" || inc.status === statusFilter;
      return matchQ && matchCat && matchUrg && matchStat;
    });

    list.sort((a, b) => {
      if (sortBy === "urgency") {
        return rank[b.urgency] - rank[a.urgency];
      }
      const diff =
        new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime();
      return sortBy === "newest" ? diff : -diff;
    });

    return list;
  }, [incidents, search, categoryFilter, urgencyFilter, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.incidents.title },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.incidents.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              {t.incidents.subtitle}
            </p>
          </div>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#193B68] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#132E52]"
          >
            <FilePlus2 className="h-4 w-4" />
            <span>{t.dashboard.reportNew}</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-[#E7EAF0] bg-white p-4 shadow-xs grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search ID, title, description..."
            aria-label="Search incidents"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs text-[#17212F] focus:border-[#3678E8] focus:bg-white focus:outline-none"
          />
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by category"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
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
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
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
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          >
            <option value="All">All Statuses</option>
            {INCIDENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "newest" | "oldest" | "urgency")
            }
            aria-label="Sort incidents"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="urgency">Sort: Highest Urgency</option>
          </select>
        </div>

        {/* List */}
        {paginated.length === 0 ? (
          <EmptyState
            title={t.common.noResults}
            description="No demo incidents match your active search or filter criteria."
          />
        ) : (
          <div className="space-y-3">
            {paginated.map((inc) => (
              <article
                key={inc.id}
                className="rounded-2xl border border-[#E7EAF0] bg-white p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#193B68]">
                      {inc.id}
                    </span>
                    <CategoryBadge category={inc.category} />
                    <UrgencyBadge urgency={inc.urgency} />
                    <StatusBadge status={inc.status} />
                    {inc.isVerified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#249B73]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <h2 className="font-heading text-base font-bold text-[#17212F]">
                    {inc.title}
                  </h2>
                  <p className="text-xs text-[#667085] line-clamp-2">
                    {inc.description}
                  </p>
                  <p className="text-[11px] text-[#667085]">
                    {inc.location.label} •{" "}
                    {format(new Date(inc.reportedAt), "dd MMM yyyy, HH:mm")} •{" "}
                    {inc.language} ({inc.inputMode})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Change status for ${inc.id}`}
                    value={inc.status}
                    onChange={(e) => {
                      updateIncidentStatus(
                        inc.id,
                        e.target.value as IncidentStatus
                      );
                      toast.success(`${inc.id} status updated.`);
                    }}
                    className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-1.5 text-xs font-medium"
                  >
                    {INCIDENT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label={`Change urgency for ${inc.id}`}
                    value={inc.urgency}
                    onChange={(e) =>
                      setPendingUrgency({
                        id: inc.id,
                        title: inc.title,
                        nextUrgency: e.target.value as UrgencyLevel,
                      })
                    }
                    className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-1.5 text-xs font-medium"
                  >
                    {URGENCY_LEVELS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>

                  <Link
                    href={`/incidents/${inc.id}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E7EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
                  >
                    <span>Details</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>

                  <Link
                    href={`/analyze/${inc.id}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#193B68] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#132E52]"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>AI Analysis</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between text-xs text-[#667085]">
          <span>
            Showing {paginated.length} of {filtered.length} incidents
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
              className="rounded-lg border border-[#E7EAF0] bg-white p-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 font-semibold text-[#17212F]">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
              className="rounded-lg border border-[#E7EAF0] bg-white p-1.5 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Urgency Change Confirmation Modal */}
        {pendingUrgency && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="urgency-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17212F]/40 p-4"
          >
            <div className="w-full max-w-md rounded-2xl border border-[#E7EAF0] bg-white p-6 shadow-xl space-y-4">
              <h2
                id="urgency-modal-title"
                className="font-heading text-lg font-bold text-[#17212F]"
              >
                Confirm Urgency Change
              </h2>
              <p className="text-sm text-[#667085]">
                Update urgency for <strong>{pendingUrgency.id}</strong> (
                {pendingUrgency.title}) to{" "}
                <strong>{pendingUrgency.nextUrgency}</strong>?
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPendingUrgency(null)}
                  className="rounded-xl border border-[#E7EAF0] px-4 py-2 text-xs font-semibold text-[#17212F]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateIncidentUrgency(
                      pendingUrgency.id,
                      pendingUrgency.nextUrgency
                    );
                    toast.success(
                      `${pendingUrgency.id} urgency changed to ${pendingUrgency.nextUrgency}.`
                    );
                    setPendingUrgency(null);
                  }}
                  className="rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white"
                >
                  Confirm Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
