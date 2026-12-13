import { Suspense } from "react";
import { IncidentsListClient } from "@/components/incidents/IncidentsListClient";

export default function IncidentsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-[#667085]">Loading incidents...</div>
      }
    >
      <IncidentsListClient />
    </Suspense>
  );
}
