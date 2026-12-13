import type { IncidentAnalysis, StructuredReport } from "@/types";

export function formatReportAsText(report: StructuredReport): string {
  return [
    "============================================================",
    "LIFEBridge AI — STRUCTURED INCIDENT REPORT (DEMO)",
    "============================================================",
    `Report ID:        ${report.id}`,
    `Incident ID:      ${report.incidentId}`,
    `Title:            ${report.title}`,
    `Category:         ${report.category}`,
    `Urgency:          ${report.urgency}`,
    `Location:         ${report.location}`,
    `Generated At:     ${report.generatedAt}`,
    "",
    "SITUATION SUMMARY",
    "-----------------",
    report.summary,
    "",
    "AFFECTED PEOPLE",
    "---------------",
    ...report.affectedPeople.map((p) => `- ${p}`),
    "",
    "IDENTIFIED RISKS",
    "----------------",
    ...report.identifiedRisks.map((r) => `- ${r}`),
    "",
    "RECOMMENDED ACTION PLAN",
    "-----------------------",
    ...report.recommendedActions.map((a) => `- ${a}`),
    "",
    "SUGGESTED DEMO RESOURCES (FICTIONAL)",
    "------------------------------------",
    ...report.suggestedResources.map((res) => `- ${res}`),
    "",
    "VERIFICATION NOTES",
    "------------------",
    report.verificationNotes,
    "============================================================",
  ].join("\n");
}

export function formatAnalysisAsText(analysis: IncidentAnalysis): string {
  return formatReportAsText({
    id: `REP-${analysis.incidentId.replace("INC-", "")}`,
    incidentId: analysis.incidentId,
    title: analysis.title,
    summary: analysis.summary,
    category: analysis.category,
    urgency: analysis.urgency,
    location: analysis.location.label,
    affectedPeople: analysis.affectedGroups,
    identifiedRisks: analysis.identifiedRisks.map(
      (r) => `${r.title}: ${r.description}`
    ),
    recommendedActions: analysis.recommendedActions.map(
      (a) => `[P${a.priority}] ${a.title} (${a.responsibleParty})`
    ),
    suggestedResources: analysis.resources.map(
      (r) => `${r.name} — ${r.location} (${r.contactPhone})`
    ),
    verificationNotes: analysis.verificationNotes,
    generatedAt: analysis.generatedAt,
    savedAt: new Date().toISOString(),
  });
}

export function formatReportsAsCsv(reports: StructuredReport[]): string {
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const headers = [
    "Report ID",
    "Incident ID",
    "Title",
    "Category",
    "Urgency",
    "Location",
    "Generated At",
    "Summary",
  ];
  const rows = reports.map((r) =>
    [
      escape(r.id),
      escape(r.incidentId),
      escape(r.title),
      escape(r.category),
      escape(r.urgency),
      escape(r.location),
      escape(r.generatedAt),
      escape(r.summary),
    ].join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = "text/plain;charset=utf-8"
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
