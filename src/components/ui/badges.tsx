import React from "react";
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Info,
} from "lucide-react";
import { STATUS_STYLES, URGENCY_STYLES } from "@/config/constants";
import type { IncidentCategory, IncidentStatus, UrgencyLevel } from "@/types";

export function UrgencyBadge({ urgency }: { urgency: UrgencyLevel }) {
  const style = URGENCY_STYLES[urgency];

  const Icon =
    urgency === "Critical"
      ? AlertOctagon
      : urgency === "High"
        ? AlertTriangle
        : urgency === "Medium"
          ? Clock
          : urgency === "Low"
            ? CheckCircle2
            : HelpCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.bg} ${style.text} ${style.border}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{urgency}</span>
    </span>
  );
}

export function StatusBadge({ status }: { status: IncidentStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.bg} ${style.text} ${style.border}`}
    >
      {status}
    </span>
  );
}

export function CategoryBadge({ category }: { category: IncidentCategory }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-0.5 text-xs font-medium text-[#17212F]">
      {category}
    </span>
  );
}

export function DemoBadge({ label = "DEMO" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[#3678E8]/30 bg-[#3678E8]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#193B68]">
      <Info className="h-3 w-3 text-[#3678E8]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
