"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  CATEGORY_IMAGES,
  INCIDENT_STATUSES,
  URGENCY_LEVELS,
} from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import type { IncidentStatus, UrgencyLevel } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import {
  CategoryBadge,
  DemoBadge,
  StatusBadge,
  UrgencyBadge,
} from "@/components/ui/badges";

export function IncidentDetailClient() {
  const params = useParams<{ id: string }>();
  const incidentId = params?.id ?? "";
  const {
    t,
    incidents,
    updateIncidentStatus,
    updateIncidentUrgency,
    updateIncidentNotes,
  } = useLifeBridge();

  const incident = incidents.find((i) => i.id === incidentId);
  const [draftNotes, setDraftNotes] = useState<string | null>(null);
  const notes = draftNotes ?? incident?.reviewerNotes ?? "";

  if (!incident) {
    return (
      <AppShell
        breadcrumbs={[
          { label: t.nav.incidents, href: "/incidents" },
          { label: incidentId },
        ]}
      >
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E7EAF0] bg-white p-8 text-center">
          <h1 className="font-heading text-xl font-bold text-[#17212F]">
            Incident Not Found
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            Could not locate demo incident {incidentId}.
          </p>
          <Link
            href="/incidents"
            className="mt-5 inline-block rounded-xl bg-[#193B68] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Incidents
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.nav.incidents, href: "/incidents" },
        { label: incident.id },
      ]}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/incidents"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3678E8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Incidents</span>
          </Link>

          <Link
            href={`/analyze/${incident.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E52]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Open AI Analysis & Report</span>
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E7EAF0] bg-white shadow-xs">
          <div className="relative h-52 w-full bg-[#F7F8FA]">
            <Image
              src={CATEGORY_IMAGES[incident.category]}
              alt={`${incident.category} response illustration`}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <div className="p-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#193B68]">
                {incident.id}
              </span>
              <CategoryBadge category={incident.category} />
              <UrgencyBadge urgency={incident.urgency} />
              <StatusBadge status={incident.status} />
              <DemoBadge label="SIMULATED INCIDENT" />
            </div>

            <h1 className="font-heading text-2xl font-bold text-[#17212F]">
              {incident.title}
            </h1>

            <p className="text-sm leading-relaxed text-[#17212F]">
              {incident.description}
            </p>

            <div className="grid gap-3 sm:grid-cols-3 text-xs text-[#667085] border-y border-[#E7EAF0] py-4">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#3678E8]" />
                <span>{incident.location.label}</span>
              </div>
              <div>
                Reported:{" "}
                <strong className="text-[#17212F]">
                  {format(new Date(incident.reportedAt), "dd MMM yyyy, HH:mm")}
                </strong>
              </div>
              <div>
                Mode / Language:{" "}
                <strong className="text-[#17212F]">
                  {incident.inputMode} • {incident.language}
                </strong>
              </div>
            </div>

            {/* Controls */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="detail-status"
                  className="block text-xs font-semibold text-[#17212F] mb-1.5"
                >
                  Update Status
                </label>
                <select
                  id="detail-status"
                  value={incident.status}
                  onChange={(e) => {
                    updateIncidentStatus(
                      incident.id,
                      e.target.value as IncidentStatus
                    );
                    toast.success("Status updated.");
                  }}
                  className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-sm"
                >
                  {INCIDENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="detail-urgency"
                  className="block text-xs font-semibold text-[#17212F] mb-1.5"
                >
                  Update Urgency
                </label>
                <select
                  id="detail-urgency"
                  value={incident.urgency}
                  onChange={(e) => {
                    updateIncidentUrgency(
                      incident.id,
                      e.target.value as UrgencyLevel
                    );
                    toast.success("Urgency updated.");
                  }}
                  className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-sm"
                >
                  {URGENCY_LEVELS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="detail-notes"
                className="block text-xs font-semibold text-[#17212F]"
              >
                Reviewer Notes & Verification
              </label>
              <textarea
                id="detail-notes"
                rows={3}
                value={notes}
                onChange={(e) => setDraftNotes(e.target.value)}
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 text-sm focus:border-[#3678E8] focus:bg-white focus:outline-none"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateIncidentNotes(incident.id, notes);
                    toast.success("Reviewer notes saved.");
                  }}
                  className="rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white"
                >
                  Save Notes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateIncidentNotes(incident.id, notes, !incident.isVerified);
                    toast.success(
                      !incident.isVerified
                        ? "Marked verified."
                        : "Marked preliminary."
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-white px-4 py-2 text-xs font-semibold text-[#17212F]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#249B73]" />
                  <span>
                    {incident.isVerified ? "Verified" : "Mark Verified"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
