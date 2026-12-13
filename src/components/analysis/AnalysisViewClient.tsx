"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCopy,
  Download,
  FileCheck2,
  MapPin,
  Phone,
  Printer,
  Save,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { INCIDENT_STATUSES } from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import {
  downloadTextFile,
  formatAnalysisAsText,
} from "@/lib/export-utils";
import { analyzeIncident } from "@/services/mock-ai";
import type { IncidentAnalysis, IncidentStatus } from "@/types";
import { AppShell } from "@/components/layout/AppShell";
import {
  CategoryBadge,
  DemoBadge,
  StatusBadge,
  UrgencyBadge,
} from "@/components/ui/badges";

export function AnalysisViewClient() {
  const params = useParams<{ id: string }>();
  const incidentId = params?.id ?? "";

  const {
    t,
    incidents,
    analyses,
    addIncidentAndAnalysis,
    toggleActionCompletion,
    verifyAnalysis,
    updateIncidentStatus,
    saveReportFromAnalysis,
  } = useLifeBridge();

  const existingAnalysis = analyses[incidentId];
  const matchingIncident = incidents.find((i) => i.id === incidentId);

  const [generatedFallback, setGeneratedFallback] =
    useState<IncidentAnalysis | null>(null);
  const [draftNotes, setDraftNotes] = useState<string | null>(null);

  const analysis = existingAnalysis ?? generatedFallback;
  const reviewerNotes = draftNotes ?? analysis?.reviewerNotes ?? "";

  useEffect(() => {
    if (!existingAnalysis && matchingIncident && !generatedFallback) {
      analyzeIncident({
        description: matchingIncident.description,
        inputMode: matchingIncident.inputMode,
        locationText: matchingIncident.location.label,
        coordinates: {
          lat: matchingIncident.location.lat,
          lng: matchingIncident.location.lng,
        },
      }).then((res) => {
        const synced: IncidentAnalysis = {
          ...res,
          incidentId: matchingIncident.id,
          title: matchingIncident.title,
          isVerified: matchingIncident.isVerified,
          reviewerNotes: matchingIncident.reviewerNotes,
          generatedAt: matchingIncident.reportedAt,
        };
        setGeneratedFallback(synced);
        addIncidentAndAnalysis(synced, matchingIncident.inputMode);
      });
    }
  }, [existingAnalysis, matchingIncident, generatedFallback, addIncidentAndAnalysis]);

  const completionStats = useMemo(() => {
    if (!analysis || analysis.recommendedActions.length === 0) {
      return { done: 0, total: 0, pct: 0 };
    }
    const done = analysis.recommendedActions.filter((a) => a.completed).length;
    const total = analysis.recommendedActions.length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [analysis]);

  if (!analysis) {
    return (
      <AppShell
        breadcrumbs={[
          { label: t.nav.dashboard, href: "/dashboard" },
          { label: "Analysis" },
        ]}
      >
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#E7EAF0] bg-white p-8 text-center">
          <h1 className="font-heading text-xl font-bold text-[#17212F]">
            Incident Analysis Not Found
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            No analysis record matched ID &ldquo;{incidentId}&rdquo;. Submit a
            new report or select an incident from the dashboard.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/report"
              className="rounded-xl bg-[#193B68] px-4 py-2 text-sm font-semibold text-white"
            >
              Report Situation
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-[#E7EAF0] px-4 py-2 text-sm font-semibold text-[#17212F]"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const currentStatus: IncidentStatus = matchingIncident?.status ?? "New";

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(formatAnalysisAsText(analysis));
      toast.success("Structured report copied to clipboard.");
    } catch {
      toast.error("Clipboard access unavailable in this browser.");
    }
  };

  const handleDownloadTxt = () => {
    downloadTextFile(
      `${analysis.incidentId}-report.txt`,
      formatAnalysisAsText(analysis)
    );
    toast.success("Report downloaded as TXT.");
  };

  const handleSaveReport = () => {
    saveReportFromAnalysis(analysis);
    toast.success("Structured report saved to Reports Center.");
  };

  const handleVerifyToggle = () => {
    const next = !analysis.isVerified;
    verifyAnalysis(analysis.incidentId, next, reviewerNotes);
    toast.success(
      next
        ? "Information marked as human-verified."
        : "Reverted to preliminary status."
    );
  };

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.nav.incidents, href: "/incidents" },
        { label: analysis.incidentId },
      ]}
    >
      <div className="space-y-6">
        {/* Top Header */}
        <div className="rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3678E8] hover:underline no-print"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <DemoBadge label="SIMULATED AI ANALYSIS" />
              <StatusBadge status={currentStatus} />
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#667085]">
                  {analysis.incidentId}
                </span>
                <CategoryBadge category={analysis.category} />
                <UrgencyBadge urgency={analysis.urgency} />
              </div>
              <h1 className="mt-2 font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
                {analysis.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#667085]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#3678E8]" />
                  {analysis.location.label}
                </span>
                <span>
                  Generated:{" "}
                  {format(new Date(analysis.generatedAt), "dd MMM yyyy, HH:mm")}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleSaveReport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#132E52]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{t.analysis.saveReport}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.common.downloadTxt}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{t.common.print}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grid: Section A, B, C */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* SECTION A — SITUATION SUMMARY */}
          <section className="lg:col-span-7 rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-[#17212F]">
                {t.analysis.situationSummary}
              </h2>
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#193B68]">
                Simulated AI Interpretation
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#17212F]">
              {analysis.summary}
            </p>
            <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#667085]">
                User-Provided Input (Raw Report)
              </p>
              <p className="mt-1.5 text-sm italic text-[#17212F]">
                &ldquo;{analysis.originalDescription}&rdquo;
              </p>
            </div>
          </section>

          {/* SECTION B — AI CLASSIFICATION */}
          <section className="lg:col-span-5 rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-[#17212F]">
                {t.analysis.aiClassification}
              </h2>
              <span className="text-[11px] font-medium text-[#667085]">
                {t.analysis.confidenceLabel}
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3">
                <dt className="text-xs text-[#667085]">Category</dt>
                <dd className="mt-1 font-semibold text-[#17212F]">
                  {analysis.category}
                </dd>
              </div>
              <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3">
                <dt className="text-xs text-[#667085]">Urgency</dt>
                <dd className="mt-1">
                  <UrgencyBadge urgency={analysis.urgency} />
                </dd>
              </div>
              <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3">
                <dt className="text-xs text-[#667085]">Language Detected</dt>
                <dd className="mt-1 font-semibold text-[#17212F]">
                  {analysis.language}
                </dd>
              </div>
              <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3">
                <dt className="text-xs text-[#667085]">Demo Score</dt>
                <dd className="mt-1 font-semibold text-[#193B68]">
                  {analysis.confidence}% (Illustrative)
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-xs font-semibold text-[#667085] mb-2 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>Potentially Affected Groups</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.affectedGroups.map((grp) => (
                  <span
                    key={grp}
                    className="rounded-lg border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#17212F]"
                  >
                    {grp}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* SECTION C — IDENTIFIED RISKS */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs">
          <h2 className="font-heading text-lg font-bold text-[#17212F]">
            {t.analysis.identifiedRisks}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {analysis.identifiedRisks.map((risk) => (
              <div
                key={risk.id}
                className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <AlertTriangle className="h-4 w-4 text-[#E78A36] shrink-0" />
                  <UrgencyBadge urgency={risk.severity} />
                </div>
                <h3 className="font-heading text-sm font-semibold text-[#17212F]">
                  {risk.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#667085]">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D & G — ACTION PLAN + HUMAN VERIFICATION */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* SECTION D — ACTION PLAN */}
          <section className="lg:col-span-7 rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-lg font-bold text-[#17212F]">
                  {t.analysis.actionPlan}
                </h2>
                <p className="text-xs text-[#667085]">
                  {completionStats.done} of {completionStats.total} steps
                  completed ({completionStats.pct}%)
                </p>
              </div>
              <div className="w-36 h-2 rounded-full bg-[#E7EAF0] overflow-hidden">
                <div
                  className="h-full bg-[#159B91] transition-all duration-300"
                  style={{ width: `${completionStats.pct}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              {analysis.recommendedActions.map((act) => (
                <label
                  key={act.id}
                  className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                    act.completed
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-[#E7EAF0] bg-[#F7F8FA] hover:bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={act.completed}
                    onChange={() =>
                      toggleActionCompletion(analysis.incidentId, act.id)
                    }
                    className="mt-1 h-4 w-4 rounded border-[#E7EAF0] text-[#159B91] focus:ring-[#3678E8]"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          act.completed
                            ? "line-through text-[#667085]"
                            : "text-[#17212F]"
                        }`}
                      >
                        P{act.priority}. {act.title}
                      </span>
                      <span className="rounded-md bg-white border border-[#E7EAF0] px-2 py-0.5 text-[11px] font-medium text-[#667085]">
                        {act.responsibleParty}
                      </span>
                    </div>
                    <p className="text-xs text-[#667085]">{act.description}</p>
                    <p className="text-[11px] font-medium text-[#193B68]">
                      Status: {act.verificationStatus}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* SECTION G — HUMAN VERIFICATION */}
          <section className="lg:col-span-5 rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              {analysis.isVerified ? (
                <ShieldCheck className="h-5 w-5 text-[#249B73]" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-[#E78A36]" />
              )}
              <h2 className="font-heading text-lg font-bold text-[#17212F]">
                {t.analysis.humanVerification}
              </h2>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
              {t.analysis.disclaimer}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="incident-status-select"
                className="block text-xs font-semibold text-[#17212F]"
              >
                Incident Status
              </label>
              <select
                id="incident-status-select"
                value={currentStatus}
                onChange={(e) => {
                  updateIncidentStatus(
                    analysis.incidentId,
                    e.target.value as IncidentStatus
                  );
                  toast.success(`Status updated to ${e.target.value}`);
                }}
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-sm text-[#17212F]"
              >
                {INCIDENT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="reviewer-notes"
                className="block text-xs font-semibold text-[#17212F]"
              >
                Reviewer Notes
              </label>
              <textarea
                id="reviewer-notes"
                rows={3}
                value={reviewerNotes}
                onChange={(e) => setDraftNotes(e.target.value)}
                placeholder="Add field verification details, contact confirmation, or remarks..."
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 text-sm text-[#17212F] focus:border-[#3678E8] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleVerifyToggle}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  analysis.isVerified
                    ? "bg-[#249B73] text-white"
                    : "bg-[#193B68] text-white hover:bg-[#132E52]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {analysis.isVerified
                    ? "Verified by Reviewer"
                    : t.analysis.markVerified}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  verifyAnalysis(
                    analysis.incidentId,
                    analysis.isVerified,
                    reviewerNotes
                  );
                  toast.success("Reviewer notes saved.");
                }}
                className="rounded-xl border border-[#E7EAF0] bg-white px-4 py-2 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
              >
                Save Notes
              </button>
            </div>
          </section>
        </div>

        {/* SECTION E — RESOURCE MATCHING */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#17212F]">
                {t.analysis.resourceMatching}
              </h2>
              <p className="text-xs text-[#667085]">
                Fictional demo organizations matched by incident category and
                proximity.
              </p>
            </div>
            <Link
              href="/resources"
              className="text-xs font-semibold text-[#3678E8] hover:underline"
            >
              Browse All Demo Resources
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {analysis.resources.map((res) => (
              <div
                key={res.id}
                className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-md bg-white border border-[#E7EAF0] px-2 py-0.5 text-[11px] font-semibold text-[#193B68]">
                      {res.category}
                    </span>
                    <h3 className="mt-1 font-heading text-sm font-bold text-[#17212F]">
                      {res.name}
                    </h3>
                  </div>
                  {res.matchScore && (
                    <span className="rounded-lg bg-[#159B91]/15 px-2.5 py-1 text-xs font-bold text-[#0E746C]">
                      {res.matchScore}% match
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#667085]">{res.location}</p>
                <div className="flex flex-wrap gap-1.5">
                  {res.servicesOffered.slice(0, 3).map((srv) => (
                    <span
                      key={srv}
                      className="rounded-md bg-white px-2 py-0.5 text-[11px] text-[#17212F] border border-[#E7EAF0]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E7EAF0] pt-2 text-[11px]">
                  <span className="font-medium text-[#249B73]">
                    {res.availability} • {res.verificationLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#17212F]">
                    <Phone className="h-3 w-3 text-[#667085]" />
                    {res.contactPhone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION F — STRUCTURED INCIDENT REPORT */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-5 w-5 text-[#193B68]" />
              <h2 className="font-heading text-lg font-bold text-[#17212F]">
                {t.analysis.structuredReport}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 no-print">
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#17212F] hover:bg-white"
              >
                <ClipboardCopy className="h-3.5 w-3.5" />
                <span>{t.common.copy}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#17212F] hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.common.downloadTxt}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveReport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#159B91] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#118279]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{t.analysis.saveReport}</span>
              </button>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4 font-mono text-xs leading-relaxed text-[#17212F]">
            {formatAnalysisAsText(analysis)}
          </pre>
        </section>
      </div>
    </AppShell>
  );
}
