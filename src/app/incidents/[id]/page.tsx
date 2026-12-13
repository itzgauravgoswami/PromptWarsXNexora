import { Suspense } from "react";
import { IncidentDetailClient } from "@/components/incidents/IncidentDetailClient";

export default function IncidentDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-[#667085]">
          Loading incident details...
        </div>
      }
    >
      <IncidentDetailClient />
    </Suspense>
  );
}
