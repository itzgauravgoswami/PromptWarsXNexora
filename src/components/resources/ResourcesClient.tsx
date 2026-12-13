"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AlertCircle, Mail, MapPin, Phone } from "lucide-react";
import { INCIDENT_CATEGORIES, RESOURCE_CATEGORIES } from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import { matchResources } from "@/services/mock-ai";
import type { IncidentCategory } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import { DemoBadge } from "@/components/ui/badges";

export function ResourcesClient() {
  const { t, resources, incidents } = useLifeBridge();

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [cityQuery, setCityQuery] = useState("");
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>(
    incidents[0]?.id ?? ""
  );

  const selectedIncident = incidents.find((i) => i.id === selectedIncidentId);

  const scoredResources = useMemo(() => {
    const baseCategory: IncidentCategory = selectedIncident?.category ?? "Flood";
    const baseLocation = selectedIncident?.location ?? {
      label: "Mumbai",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 19.076,
      lng: 72.8777,
    };

    const withScores = resources.map((res) => {
      const matched = matchResources(baseCategory, baseLocation, [res]);
      return matched[0] ?? { ...res, matchScore: 50 };
    });

    const q = cityQuery.trim().toLowerCase();

    return withScores
      .filter((r) => {
        const matchCat =
          categoryFilter === "All" || r.category === categoryFilter;
        const matchAvail =
          availabilityFilter === "All" || r.availability === availabilityFilter;
        const matchCity =
          !q ||
          r.city.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q);
        return matchCat && matchAvail && matchCity;
      })
      .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));
  }, [
    resources,
    selectedIncident,
    categoryFilter,
    availabilityFilter,
    cityQuery,
  ]);

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.resources.title },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.resources.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              {t.resources.subtitle}
            </p>
          </div>
          <DemoBadge label="FICTIONAL DEMO DIRECTORY" />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#E78A36]" />
          <span>{t.resources.fictionalNotice}</span>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-[#E7EAF0] bg-white p-4 shadow-xs grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="search"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder="Filter by city or organization..."
            aria-label="Filter resources by location"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by resource category"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          >
            <option value="All">All Categories</option>
            {RESOURCE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
            aria-label="Filter by availability"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          >
            <option value="All">All Availability</option>
            <option value="Available">Available</option>
            <option value="Limited Capacity">Limited Capacity</option>
            <option value="Standby">Standby</option>
          </select>
          <select
            value={selectedIncidentId}
            onChange={(e) => setSelectedIncidentId(e.target.value)}
            aria-label="Score suitability for incident"
            className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-xs"
          >
            {incidents.map((inc) => (
              <option key={inc.id} value={inc.id}>
                Match for: {inc.id} ({inc.category})
              </option>
            ))}
          </select>
        </div>

        {/* Resource Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {scoredResources.map((res) => (
            <article
              key={res.id}
              className="overflow-hidden rounded-2xl border border-[#E7EAF0] bg-white shadow-xs flex flex-col"
            >
              <div className="relative h-40 w-full bg-[#F7F8FA]">
                <Image
                  src={res.image}
                  alt={res.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                {res.matchScore !== undefined && (
                  <span className="absolute right-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-[#0E746C] shadow-xs">
                    {res.matchScore}% {t.resources.matchScore}
                  </span>
                )}
              </div>

              <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-[#F7F8FA] border border-[#E7EAF0] px-2 py-0.5 text-[11px] font-semibold text-[#193B68]">
                      {res.category}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        res.availability === "Available"
                          ? "text-[#249B73]"
                          : res.availability === "Limited Capacity"
                            ? "text-[#E78A36]"
                            : "text-[#667085]"
                      }`}
                    >
                      {res.availability}
                    </span>
                  </div>

                  <h2 className="font-heading text-base font-bold text-[#17212F]">
                    {res.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#667085]">
                    {res.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-[#667085]">
                    <MapPin className="h-3.5 w-3.5 text-[#3678E8] shrink-0" />
                    <span>{res.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {res.servicesOffered.map((srv) => (
                      <span
                        key={srv}
                        className="rounded-md bg-[#F7F8FA] px-2 py-0.5 text-[11px] text-[#17212F]"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#E7EAF0] pt-3 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between text-[#667085]">
                    <span>Supported:</span>
                    <span className="font-medium text-[#17212F]">
                      {res.supportedCategories
                        .filter((c) => INCIDENT_CATEGORIES.includes(c))
                        .join(", ")}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#17212F]">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Phone className="h-3 w-3 text-[#667085]" />
                      {res.contactPhone}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#667085]">
                      <Mail className="h-3 w-3" />
                      {res.contactEmail}
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#B54708]">
                    {res.verificationLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
