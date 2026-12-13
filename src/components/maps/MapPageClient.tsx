"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AlertCircle, MapPin, Sparkles } from "lucide-react";
import { INCIDENT_CATEGORIES } from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import type { Incident } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import { CategoryBadge, DemoBadge, UrgencyBadge } from "@/components/ui/badges";

const LeafletMapCanvas = dynamic(
  () =>
    import("@/components/maps/LeafletMapCanvas").then(
      (mod) => mod.LeafletMapCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-2xl border border-[#E7EAF0] bg-white text-sm text-[#667085]">
        Loading interactive crisis map...
      </div>
    ),
  }
);

export function MapPageClient() {
  const { t, incidents } = useLifeBridge();
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(
    incidents[0]?.id ?? null
  );

  const filtered = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    return incidents.filter((inc) => {
      const matchCat =
        categoryFilter === "All" || inc.category === categoryFilter;
      const matchLoc =
        !q ||
        inc.location.label.toLowerCase().includes(q) ||
        inc.location.city.toLowerCase().includes(q) ||
        inc.title.toLowerCase().includes(q);
      return matchCat && matchLoc;
    });
  }, [incidents, categoryFilter, locationQuery]);

  const selectedIncident =
    filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.map.title },
      ]}
    >
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.map.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">{t.map.subtitle}</p>
          </div>
          <DemoBadge label="SIMULATED MARKERS" />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs text-[#193B68]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#3678E8]" />
          <span>{t.map.simulatedNotice}</span>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="search"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            placeholder="Search by city, state, or landmark..."
            aria-label="Search map by location"
            className="flex-1 rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2 text-sm focus:border-[#3678E8] focus:outline-none"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter map by category"
            className="rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2 text-sm"
          >
            <option value="All">All Categories</option>
            {INCIDENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Map + Side Panel */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <LeafletMapCanvas
              incidents={filtered}
              selectedId={selectedIncident?.id ?? null}
              onSelect={(inc: Incident) => setSelectedId(inc.id)}
            />

            {selectedIncident && (
              <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#193B68]">
                      {selectedIncident.id}
                    </span>
                    <CategoryBadge category={selectedIncident.category} />
                    <UrgencyBadge urgency={selectedIncident.urgency} />
                  </div>
                  <h2 className="font-heading text-base font-bold text-[#17212F]">
                    {selectedIncident.title}
                  </h2>
                  <p className="text-xs text-[#667085] flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#3678E8]" />
                    {selectedIncident.location.label} (
                    {selectedIncident.location.lat.toFixed(3)},{" "}
                    {selectedIncident.location.lng.toFixed(3)})
                  </p>
                </div>

                <Link
                  href={`/analyze/${selectedIncident.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Open Analysis</span>
                </Link>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-[#E7EAF0] bg-white p-4 shadow-xs">
            <h2 className="font-heading text-sm font-bold text-[#17212F] mb-3">
              Simulated Incidents ({filtered.length})
            </h2>
            <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {filtered.map((inc) => {
                const active = inc.id === selectedIncident?.id;
                return (
                  <button
                    key={inc.id}
                    type="button"
                    onClick={() => setSelectedId(inc.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? "border-[#3678E8] bg-blue-50/40"
                        : "border-[#E7EAF0] bg-[#F7F8FA] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#193B68]">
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
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
