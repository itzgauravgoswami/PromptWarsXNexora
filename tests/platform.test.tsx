import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { INITIAL_ANALYSES, INITIAL_INCIDENTS } from "@/data/mock-data";
import { LifeBridgeProvider, useLifeBridge } from "@/hooks/use-lifebridge-store";
import { formatReportAsText, formatReportsAsCsv } from "@/lib/export-utils";
import { loadFromStorage, saveToStorage } from "@/lib/storage";
import { incidentSubmissionSchema, validateImageFile } from "@/lib/validation";
import { generateStructuredReport } from "@/services/mock-ai";
import { ReportFormClient } from "@/components/reporting/ReportFormClient";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/report",
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({ id: "INC-2026-101" }),
}));

function StoreHarness() {
  const { preferences, setLanguage, analyses, toggleActionCompletion, t } =
    useLifeBridge();

  const firstAnalysis = analyses["INC-2026-101"];
  const firstAction = firstAnalysis?.recommendedActions[0];

  return (
    <div>
      <span data-testid="lang">{preferences.language}</span>
      <span data-testid="dash-title">{t.dashboard.title}</span>
      <button type="button" onClick={() => setLanguage("hi")}>
        Switch Hindi
      </button>
      <span data-testid="action-done">
        {String(firstAction?.completed ?? false)}
      </span>
      <button
        type="button"
        onClick={() =>
          firstAction && toggleActionCompletion("INC-2026-101", firstAction.id)
        }
      >
        Toggle Action
      </button>
    </div>
  );
}

describe("Validation, Persistence, Components & Store", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("validates incident submission input including empty and oversized text", () => {
    expect(
      incidentSubmissionSchema.safeParse({
        description: "",
        inputMode: "text",
      }).success
    ).toBe(false);

    expect(
      incidentSubmissionSchema.safeParse({
        description: "a".repeat(2500),
        inputMode: "text",
      }).success
    ).toBe(false);

    expect(
      incidentSubmissionSchema.safeParse({
        description: "Children are stuck near school and water is rising.",
        locationText: "Mumbai",
        inputMode: "text",
      }).success
    ).toBe(true);
  });

  it("validates uploaded image types and size limits", () => {
    expect(
      validateImageFile({
        type: "application/pdf",
        size: 1024,
        name: "doc.pdf",
      }).valid
    ).toBe(false);

    expect(
      validateImageFile({
        type: "image/jpeg",
        size: 10 * 1024 * 1024,
        name: "huge.jpg",
      }).valid
    ).toBe(false);

    expect(
      validateImageFile({
        type: "image/png",
        size: 500_000,
        name: "scene.png",
      }).valid
    ).toBe(true);
  });

  it("handles valid, corrupted, and missing localStorage data safely", () => {
    saveToStorage("test_key", { ok: true, count: 3 });
    expect(loadFromStorage("test_key", { ok: false, count: 0 })).toEqual({
      ok: true,
      count: 3,
    });

    window.localStorage.setItem("corrupted_key", "{not-valid-json");
    expect(loadFromStorage("corrupted_key", { fallback: true })).toEqual({
      fallback: true,
    });
  });

  it("filters seeded incidents by category and urgency", () => {
    const criticalFloods = INITIAL_INCIDENTS.filter(
      (i) => i.category === "Flood" && i.urgency === "Critical"
    );
    expect(criticalFloods.length).toBeGreaterThanOrEqual(2);
  });

  it("generates TXT and CSV exports from structured reports", () => {
    const analysis = INITIAL_ANALYSES["INC-2026-101"];
    expect(analysis).toBeDefined();
    if (!analysis) return;

    const report = generateStructuredReport(analysis);
    const txt = formatReportAsText(report);
    const csv = formatReportsAsCsv([report]);

    expect(txt).toContain(report.incidentId);
    expect(txt).toContain("RECOMMENDED ACTION PLAN");
    expect(csv).toContain("Report ID,Incident ID");
    expect(csv).toContain(report.id);
  });

  it("supports language switching and action checklist updates in LifeBridgeProvider", async () => {
    render(
      <LifeBridgeProvider>
        <StoreHarness />
      </LifeBridgeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("lang").textContent).toBe("en");
    });

    fireEvent.click(screen.getByText("Switch Hindi"));
    await waitFor(() => {
      expect(screen.getByTestId("lang").textContent).toBe("hi");
      expect(screen.getByTestId("dash-title").textContent).toBe(
        "संकट बुद्धिमत्ता अवलोकन"
      );
    });

    expect(screen.getByTestId("action-done").textContent).toBe("false");
    fireEvent.click(screen.getByText("Toggle Action"));
    await waitFor(() => {
      expect(screen.getByTestId("action-done").textContent).toBe("true");
    });
  });

  it("renders ReportFormClient and preloads the Demo Scenario on click", async () => {
    render(
      <LifeBridgeProvider>
        <ReportFormClient />
      </LifeBridgeProvider>
    );

    const demoBtn = screen.getByRole("button", { name: /Try Demo Scenario/i });
    fireEvent.click(demoBtn);

    const textarea = screen.getByLabelText(/Situation Description/i) as HTMLTextAreaElement;
    await waitFor(() => {
      expect(textarea.value).toContain("Children are stuck near the school");
    });
  });
});
