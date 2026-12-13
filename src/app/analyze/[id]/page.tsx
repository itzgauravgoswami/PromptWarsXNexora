import { Suspense } from "react";
import { AnalysisViewClient } from "@/components/analysis/AnalysisViewClient";

export default function AnalyzePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-[#667085]">
          Loading structured analysis...
        </div>
      }
    >
      <AnalysisViewClient />
    </Suspense>
  );
}
